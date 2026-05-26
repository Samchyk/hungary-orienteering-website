'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const contactFormSchema = z.object({
  name: z.string().min(2, 'A név legalább 2 karakter hosszú kell legyen'),
  email: z.string().email('Érvényes email cím szükséges'),
  topic: z.string().min(1, 'Kérjük válassz egy témát'),
  message: z.string().min(10, 'Az üzenet legalább 10 karakter hosszú kell legyen'),
  subscribe: z.boolean().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log('[v0] Form submitted:', data);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 3000);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Név
          </label>
          <input
            {...register('name')}
            id="name"
            type="text"
            placeholder="A te neved"
            className="w-full px-4 py-2 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0"
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email
          </label>
          <input
            {...register('email')}
            id="email"
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-2 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0"
          />
          {errors.email && (
            <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Topic Field */}
        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-foreground mb-2">
            Téma
          </label>
          <select
            {...register('topic')}
            id="topic"
            className="w-full px-4 py-2 bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0"
          >
            <option value="">Válassz egy témát</option>
            <option value="general">Általános kérdés</option>
            <option value="event">Versenyről</option>
            <option value="training">Edzésről</option>
            <option value="other">Egyéb</option>
          </select>
          {errors.topic && (
            <p className="text-destructive text-sm mt-1">{errors.topic.message}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
            Üzenet
          </label>
          <textarea
            {...register('message')}
            id="message"
            rows={6}
            placeholder="Írd meg az üzeneted..."
            className="w-full px-4 py-2 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 resize-none"
          />
          {errors.message && (
            <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        {/* Subscribe Checkbox */}
        <div className="flex items-center gap-3">
          <input
            {...register('subscribe')}
            id="subscribe"
            type="checkbox"
            className="w-4 h-4 accent-primary"
          />
          <label htmlFor="subscribe" className="text-sm text-muted-foreground">
            Akarom feliratkozni az e-mail hírlevélre az orientációs futásról
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
        >
          Üzenet küldése
        </button>

        {/* Email Reference */}
        <p className="text-xs text-muted-foreground text-center">
          Email: info@hungarytajfutas.com
        </p>
      </form>

      {/* Success Dialog */}
      <Dialog open={isSuccess} onOpenChange={setIsSuccess}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sikeresen elküldve</DialogTitle>
            <DialogDescription>
              Köszönjük az üzenetért. Hamarosan felvesszük veled a kapcsolatot.
            </DialogDescription>
          </DialogHeader>
          <div className="text-center">
            <button
              onClick={() => setIsSuccess(false)}
              className="px-6 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium text-sm"
            >
              Bezárás
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
