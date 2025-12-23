
import React, { useState, useRef } from 'react';
import { db, ref, push, remove, set } from '../firebase';
import { AppItem } from '../types';
import { Plus, Trash2, Link as LinkIcon, Upload, Image as ImageIcon, AlertCircle, Edit3, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AdminPanelProps {
  apps: AppItem[];
}

const IMGBB_API_KEY = "dfafc69822e4f0a3241a0684f3266a7d";

const AdminPanel: React.FC<AdminPanelProps> = ({ apps }) => {
  const [appName, setAppName] = useState('');
  const [appUrl, setAppUrl] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    }
  };

  const uploadToImgBB = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      return data.data.url;
    } else {
      throw new Error("ImgBB upload failed");
    }
  };

  const resetForm = () => {
    setAppName('');
    setAppUrl('');
    setLogoFile(null);
    setPreviewUrl(null);
    setEditingId(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleEditClick = (app: AppItem) => {
    setEditingId(app.id);
    setAppName(app.name);
    setAppUrl(app.url);
    setPreviewUrl(app.logoUrl);
    setLogoFile(null); // Reset file so we don't re-upload unless changed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName || !appUrl || (!logoFile && !editingId)) {
      setError("Please fill all fields and provide a logo!");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      let finalLogoUrl = previewUrl || '';

      // 1. Upload new logo if a file was selected
      if (logoFile) {
        finalLogoUrl = await uploadToImgBB(logoFile);
      }

      // 2. Save/Update in Firebase
      if (editingId) {
        const appRef = ref(db, `apps/${editingId}`);
        await set(appRef, {
          name: appName,
          url: appUrl,
          logoUrl: finalLogoUrl,
          createdAt: apps.find(a => a.id === editingId)?.createdAt || Date.now(),
          iconColor: '#8b5cf6'
        });
      } else {
        