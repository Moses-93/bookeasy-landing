'use client';

import React, { useState } from 'react';

import Image from 'next/image';

import InstagramIcon from '@mui/icons-material/Instagram';
import { ChevronLeft, ChevronRight, MapPin, Phone, Send, X } from 'lucide-react';

import { type IPhoto, type IPublicMasterProfile, phoneNumberSchema } from '@/lib/types';

export const MasterHero: React.FC<{
  info: IPublicMasterProfile;
  topRightSlot?: React.ReactNode;
}> = ({ info, topRightSlot }) => {
  const { name, contact, avatarUrl, coverUrl } = info;

  const socials = [];
  if (contact.telegramLink) {
    socials.push({
      icon: Send,
      href: contact.telegramLink,
      label: 'Telegram',
    });
  }
  if (contact.instagramLink) {
    socials.push({
      icon: InstagramIcon,
      href: contact.instagramLink,
      label: 'Instagram',
    });
  }
  if (contact.phoneNumber) {
    const parsedPhone = phoneNumberSchema.safeParse(contact.phoneNumber);
    if (parsedPhone.success) {
      socials.push({ icon: Phone, href: `tel:${parsedPhone.data}`, label: 'Phone' });
    }
  }
  if (contact.googleMapsLink) {
    socials.push({
      icon: MapPin,
      href: contact.googleMapsLink,
      label: 'Map',
    });
  }

  return (
    <div className="mb-8 w-full">
      {/* Cover */}
      <div className="relative h-56 w-full sm:h-72">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt="Cover"
            fill
            priority
            className="h-full w-full object-cover"
            unoptimized
          />
        ) : (
          <div className="from-muted via-muted/70 to-border/60 h-full w-full bg-gradient-to-tr" />
        )}
        {topRightSlot ? <div className="absolute top-4 right-4 z-20">{topRightSlot}</div> : null}
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative z-10 -mt-12 mb-4 flex flex-col items-center gap-4 text-center sm:-mt-16 sm:mb-6 sm:flex-row sm:items-end sm:gap-5 sm:text-left">
          {/* Avatar */}
          <div className="border-card bg-muted relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 shadow-sm sm:h-32 sm:w-32">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={name}
                fill
                loading="eager"
                className="h-full w-full object-cover"
                unoptimized
              />
            ) : (
              <div className="bg-muted text-muted-foreground flex h-full w-full items-center justify-center text-3xl font-bold">
                {name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Title & Address */}
          <div className="flex flex-1 flex-col items-center pt-1 sm:items-start sm:pt-0 sm:pb-2">
            <h1 className="text-foreground text-2xl font-semibold tracking-tight sm:text-3xl">
              {name}
            </h1>
            {contact.address ? (
              <div className="text-muted-foreground mt-1.5 flex items-center justify-center gap-1.5 text-[13px] font-medium sm:justify-start">
                <MapPin size={14} className="shrink-0" />
                {contact.googleMapsLink ? (
                  <a
                    href={contact.googleMapsLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="decoration-border hover:text-foreground truncate underline underline-offset-2 transition-colors">
                    {contact.address}
                  </a>
                ) : (
                  <span className="truncate">{contact.address}</span>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Socials & About */}
        <div className="mx-auto mb-2 flex max-w-2xl flex-col items-center text-center sm:mx-0 sm:items-start sm:text-left">
          {socials.length > 0 && (
            <div className="mb-6 flex flex-wrap justify-center gap-2.5 sm:justify-start">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border-border bg-card/60 text-muted-foreground hover:bg-card hover:text-foreground flex h-10 w-10 items-center justify-center rounded-full border shadow-[0_4px_16px_rgba(0,0,0,0.02)] backdrop-blur-md transition-all duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                  aria-label={s.label}>
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          )}

          {contact.about ? (
            <p className="text-muted-foreground mb-2 text-left text-[14px] leading-relaxed whitespace-pre-line">
              {contact.about}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export const MasterPortfolio: React.FC<{ photos: IPhoto[] }> = ({ photos }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null && selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null && selectedIndex < photos.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  return (
    <>
      <div className="-mx-4 mt-2 mb-8 sm:mx-0">
        <div className="flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] sm:scroll-px-0 sm:gap-4 [&::-webkit-scrollbar]:hidden">
          {/* Left spacer for mobile (4px width + 12px gap = 16px offset) */}
          <div className="w-1 shrink-0 sm:hidden" aria-hidden="true"></div>

          {photos.map((photo, index) => (
            <button
              key={photo.photoId}
              onClick={() => setSelectedIndex(index)}
              className="bg-muted group relative aspect-[3/4] w-[200px] shrink-0 cursor-zoom-in snap-start overflow-hidden rounded-2xl transition-opacity hover:opacity-90 sm:w-[260px]">
              <div className="absolute inset-0 z-10 bg-black/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <Image
                src={photo.url}
                alt="Portfolio"
                fill
                loading={index === 0 ? 'eager' : undefined}
                className="h-full w-full object-cover"
                unoptimized
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 duration-200 sm:p-8">
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 z-[101] p-3 text-white/70 transition-colors hover:text-white sm:top-8 sm:right-8">
            <X size={28} />
          </button>

          {selectedIndex > 0 && (
            <button
              onClick={handlePrev}
              className="absolute top-1/2 left-2 z-[101] -translate-y-1/2 p-3 text-white/50 transition-colors hover:text-white sm:left-8">
              <ChevronLeft size={36} />
            </button>
          )}

          <Image
            src={photos[selectedIndex].url}
            alt="Fullscreen"
            width={1200}
            height={1200}
            className="h-auto max-h-full w-auto max-w-full rounded-xl object-contain select-none"
            onClick={(e) => e.stopPropagation()}
            unoptimized
          />

          {selectedIndex < photos.length - 1 && (
            <button
              onClick={handleNext}
              className="absolute top-1/2 right-2 z-[101] -translate-y-1/2 p-3 text-white/50 transition-colors hover:text-white sm:right-8">
              <ChevronRight size={36} />
            </button>
          )}

          <div
            className="absolute inset-0 z-[-1] cursor-zoom-out"
            onClick={() => setSelectedIndex(null)}
            aria-label="Закрити"
          />
        </div>
      )}
    </>
  );
};

export const CompactMasterHeader: React.FC<{ info: IPublicMasterProfile }> = ({ info }) => {
  return (
    <div className="border-border bg-card/95 mb-6 flex items-center gap-3 rounded-2xl border p-3 shadow-[0_4px_12px_-8px_rgba(24,24,27,0.2)] backdrop-blur-md">
      <div className="border-border bg-muted relative h-10 w-10 shrink-0 overflow-hidden rounded-full border">
        {info.avatarUrl ? (
          <Image
            src={info.avatarUrl}
            alt={info.name}
            fill
            className="h-full w-full object-cover"
            unoptimized
          />
        ) : (
          <div className="text-muted-foreground flex h-full w-full items-center justify-center text-sm font-bold">
            {info.name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h2 className="text-foreground truncate text-sm leading-tight font-semibold tracking-tight">
          {info.name}
        </h2>
        {info.contact.address ? (
          <p className="text-muted-foreground mt-0.5 truncate text-[11px]">
            {info.contact.address}
          </p>
        ) : null}
      </div>
    </div>
  );
};
