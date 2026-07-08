import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, Trash2 } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import type { Service, PricingPlan, Testimonial, FAQItem } from '../../types';

type Section = 'hero' | 'about' | 'services' | 'pricing' | 'testimonials' | 'faq' | 'contact' | 'social' | 'profile';

const sections: { key: Section; label: string }[] = [
  { key: 'hero', label: 'Hero Section' },
  { key: 'about', label: 'About Section' },
  { key: 'services', label: 'Services' },
  { key: 'pricing', label: 'Pricing Plans' },
  { key: 'testimonials', label: 'Testimonials' },
  { key: 'faq', label: 'FAQ' },
  { key: 'contact', label: 'Contact Info' },
  { key: 'social', label: 'Social Links' },
  { key: 'profile', label: 'Profile' },
];

export default function AdminContent() {
  const { content, updateContent } = useData();
  const [activeSection, setActiveSection] = useState<Section>('hero');
  const [localContent, setLocalContent] = useState(content);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 600));
    updateContent(localContent);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateField = (path: string, value: string | boolean) => {
    setLocalContent(prev => {
      const updated = { ...prev };
      const keys = path.split('.');
      let obj: Record<string, unknown> = updated as Record<string, unknown>;
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]] as Record<string, unknown>;
      }
      obj[keys[keys.length - 1]] = value;
      return updated;
    });
  };

  const addService = () => {
    const newService: Service = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      icon: 'Building2',
    };
    setLocalContent(prev => ({ ...prev, services: [...prev.services, newService] }));
  };

  const removeService = (id: string) => {
    setLocalContent(prev => ({ ...prev, services: prev.services.filter(s => s.id !== id) }));
  };

  const updateService = (id: string, field: string, value: string) => {
    setLocalContent(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, [field]: value } : s),
    }));
  };

  const addPricing = () => {
    const newPlan: PricingPlan = {
      id: crypto.randomUUID(),
      name: '',
      price: '',
      description: '',
      features: [''],
      highlighted: false,
    };
    setLocalContent(prev => ({ ...prev, pricing: [...prev.pricing, newPlan] }));
  };

  const removePricing = (id: string) => {
    setLocalContent(prev => ({ ...prev, pricing: prev.pricing.filter(p => p.id !== id) }));
  };

  const updatePricing = (id: string, field: string, value: string | boolean | string[]) => {
    setLocalContent(prev => ({
      ...prev,
      pricing: prev.pricing.map(p => p.id === id ? { ...p, [field]: value } : p),
    }));
  };

  const addTestimonial = () => {
    const newTest: Testimonial = {
      id: crypto.randomUUID(),
      name: '',
      role: '',
      company: '',
      content: '',
      avatar: '',
    };
    setLocalContent(prev => ({ ...prev, testimonials: [...prev.testimonials, newTest] }));
  };

  const removeTestimonial = (id: string) => {
    setLocalContent(prev => ({ ...prev, testimonials: prev.testimonials.filter(t => t.id !== id) }));
  };

  const updateTestimonial = (id: string, field: string, value: string) => {
    setLocalContent(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => t.id === id ? { ...t, [field]: value } : t),
    }));
  };

  const addFAQ = () => {
    const newFAQ: FAQItem = {
      id: crypto.randomUUID(),
      question: '',
      answer: '',
    };
    setLocalContent(prev => ({ ...prev, faq: [...prev.faq, newFAQ] }));
  };

  const removeFAQ = (id: string) => {
    setLocalContent(prev => ({ ...prev, faq: prev.faq.filter(f => f.id !== id) }));
  };

  const updateFAQ = (id: string, field: string, value: string) => {
    setLocalContent(prev => ({
      ...prev,
      faq: prev.faq.map(f => f.id === id ? { ...f, [field]: value } : f),
    }));
  };

  const addPricingFeature = (planId: string) => {
    setLocalContent(prev => ({
      ...prev,
      pricing: prev.pricing.map(p => p.id === planId ? { ...p, features: [...p.features, ''] } : p),
    }));
  };

  const updatePricingFeature = (planId: string, index: number, value: string) => {
    setLocalContent(prev => ({
      ...prev,
      pricing: prev.pricing.map(p => p.id === planId ? {
        ...p, features: p.features.map((f, i) => i === index ? value : f),
      } : p),
    }));
  };

  const removePricingFeature = (planId: string, index: number) => {
    setLocalContent(prev => ({
      ...prev,
      pricing: prev.pricing.map(p => p.id === planId ? {
        ...p, features: p.features.filter((_, i) => i !== index),
      } : p),
    }));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'hero':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
              <input type="text" value={localContent.hero.title} onChange={e => updateField('hero.title', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Headline</label>
              <textarea value={localContent.hero.headline} onChange={e => updateField('hero.headline', e.target.value)} rows={2} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subtitle</label>
              <textarea value={localContent.hero.subtitle} onChange={e => updateField('hero.subtitle', e.target.value)} rows={2} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">CTA Text</label>
              <input type="text" value={localContent.hero.ctaText} onChange={e => updateField('hero.ctaText', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
              <input type="text" value={localContent.about.title} onChange={e => updateField('about.title', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content</label>
              <textarea value={localContent.about.content} onChange={e => updateField('about.content', e.target.value)} rows={5} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Image URL</label>
              <input type="url" value={localContent.about.image} onChange={e => updateField('about.image', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
          </div>
        );
      case 'services':
        return (
          <div className="space-y-4">
            {localContent.services.map((service) => (
              <div key={service.id} className="glass-card rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Service</span>
                  <button onClick={() => removeService(service.id)} className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input type="text" value={service.title} onChange={e => updateService(service.id, 'title', e.target.value)} placeholder="Title" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <textarea value={service.description} onChange={e => updateService(service.id, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
                <input type="text" value={service.icon} onChange={e => updateService(service.id, 'icon', e.target.value)} placeholder="Icon name (e.g. Building2)" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
              </div>
            ))}
            <button onClick={addService} className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-primary hover:bg-primary/10 transition-colors cursor-pointer">
              <Plus className="w-4 h-4" /> Add Service
            </button>
          </div>
        );
      case 'pricing':
        return (
          <div className="space-y-4">
            {localContent.pricing.map((plan) => (
              <div key={plan.id} className="glass-card rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Plan</span>
                  <button onClick={() => removePricing(plan.id)} className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input type="text" value={plan.name} onChange={e => updatePricing(plan.id, 'name', e.target.value)} placeholder="Plan name" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <input type="text" value={plan.price} onChange={e => updatePricing(plan.id, 'price', e.target.value)} placeholder="Price (e.g. $499)" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <textarea value={plan.description} onChange={e => updatePricing(plan.id, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={plan.highlighted} onChange={e => updatePricing(plan.id, 'highlighted', e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">Highlighted (Most Popular)</span>
                </label>
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Features</label>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 mb-2">
                      <input type="text" value={feature} onChange={e => updatePricingFeature(plan.id, i, e.target.value)} className="flex-1 px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                      <button onClick={() => removePricingFeature(plan.id, i)} className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => addPricingFeature(plan.id)} className="text-xs text-primary hover:underline cursor-pointer">+ Add feature</button>
                </div>
              </div>
            ))}
            <button onClick={addPricing} className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-primary hover:bg-primary/10 transition-colors cursor-pointer">
              <Plus className="w-4 h-4" /> Add Plan
            </button>
          </div>
        );
      case 'testimonials':
        return (
          <div className="space-y-4">
            {localContent.testimonials.map((test) => (
              <div key={test.id} className="glass-card rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">Testimonial</span>
                  <button onClick={() => removeTestimonial(test.id)} className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input type="text" value={test.name} onChange={e => updateTestimonial(test.id, 'name', e.target.value)} placeholder="Name" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <input type="text" value={test.role} onChange={e => updateTestimonial(test.id, 'role', e.target.value)} placeholder="Role" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <input type="text" value={test.company} onChange={e => updateTestimonial(test.id, 'company', e.target.value)} placeholder="Company" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <textarea value={test.content} onChange={e => updateTestimonial(test.id, 'content', e.target.value)} placeholder="Testimonial content" rows={3} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
                <input type="url" value={test.avatar} onChange={e => updateTestimonial(test.id, 'avatar', e.target.value)} placeholder="Avatar URL" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
              </div>
            ))}
            <button onClick={addTestimonial} className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-primary hover:bg-primary/10 transition-colors cursor-pointer">
              <Plus className="w-4 h-4" /> Add Testimonial
            </button>
          </div>
        );
      case 'faq':
        return (
          <div className="space-y-4">
            {localContent.faq.map((item) => (
              <div key={item.id} className="glass-card rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900 dark:text-white">FAQ</span>
                  <button onClick={() => removeFAQ(item.id)} className="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <input type="text" value={item.question} onChange={e => updateFAQ(item.id, 'question', e.target.value)} placeholder="Question" className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
                <textarea value={item.answer} onChange={e => updateFAQ(item.id, 'answer', e.target.value)} placeholder="Answer" rows={3} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none" />
              </div>
            ))}
            <button onClick={addFAQ} className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-primary hover:bg-primary/10 transition-colors cursor-pointer">
              <Plus className="w-4 h-4" /> Add FAQ
            </button>
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" value={localContent.contact.email} onChange={e => updateField('contact.email', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
              <input type="text" value={localContent.contact.phone} onChange={e => updateField('contact.phone', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">WhatsApp</label>
              <input type="text" value={localContent.contact.whatsapp} onChange={e => updateField('contact.whatsapp', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
              <input type="text" value={localContent.contact.address} onChange={e => updateField('contact.address', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
          </div>
        );
      case 'social':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">GitHub URL</label>
              <input type="url" value={localContent.social.github} onChange={e => updateField('social.github', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">LinkedIn URL</label>
              <input type="url" value={localContent.social.linkedin} onChange={e => updateField('social.linkedin', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Facebook URL</label>
              <input type="url" value={localContent.social.facebook} onChange={e => updateField('social.facebook', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Instagram URL</label>
              <input type="url" value={localContent.social.instagram} onChange={e => updateField('social.instagram', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
              <input type="text" value={localContent.profile.name} onChange={e => updateField('profile.name', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
              <input type="text" value={localContent.profile.title} onChange={e => updateField('profile.title', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Avatar URL</label>
              <input type="url" value={localContent.profile.avatar} onChange={e => updateField('profile.avatar', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo URL</label>
              <input type="url" value={localContent.profile.logo} onChange={e => updateField('profile.logo', e.target.value)} className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50" />
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Website Content</h1>
          <p className="text-gray-500 dark:text-gray-500 mt-1">Edit all website content from here.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="flex gap-6 flex-col lg:flex-row">
        <div className="lg:w-64 shrink-0">
          <div className="glass-card rounded-xl p-2 space-y-1">
            {sections.map((sec) => (
              <button
                key={sec.key}
                onClick={() => setActiveSection(sec.key)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeSection === sec.key
                    ? 'bg-primary/10 text-primary'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-card'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-xl p-6"
          >
            {renderSection()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
