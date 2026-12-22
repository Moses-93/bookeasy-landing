'use client';

import React, { useState } from 'react';

import { useMask } from '@react-input/mask';
import { type CountryCode, getExampleNumber } from 'libphonenumber-js';
import examples from 'libphonenumber-js/mobile/examples';
import { Globe, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { type Control, Controller, useFormContext, useWatch } from 'react-hook-form';
import PhoneInput from 'react-phone-number-input';
import en from 'react-phone-number-input/locale/en';
import ua from 'react-phone-number-input/locale/ua';
import 'react-phone-number-input/style.css';

import type { Locale } from '@/i18n/config';
import { createPhoneNumberSchema } from '@/lib/phone';
import {
  DEFAULT_FORM_FIELDS,
  type IClientFormData,
  type IClientFormInput,
  type IFormField,
} from '@/lib/types';

const PHONE_LABELS: Record<Locale, typeof ua> = {
  uk: ua,
  en,
};

interface IClientFormFieldsProps {
  disabled?: boolean;
  formFields?: IFormField[] | null;
  defaultCountry: CountryCode;
}

const FieldError: React.FC<{ message?: string }> = ({ message }) => {
  const t = useTranslations();
  if (!message) return null;

  const text = message.startsWith('validation.') ? t(message as Parameters<typeof t>[0]) : message;

  return (
    <p role="alert" className="text-destructive mt-1 text-xs font-medium">
      {text}
    </p>
  );
};

interface FieldClearButtonProps {
  control: Control<IClientFormInput, unknown, IClientFormData>;
  name: keyof IClientFormInput;
  inputId: string;
  disabled: boolean;
  label: string;
  forceVisible?: boolean;
  onClear: () => void;
}

const FieldClearButton: React.FC<FieldClearButtonProps> = ({
  control,
  name,
  inputId,
  disabled,
  label,
  forceVisible = false,
  onClear,
}) => {
  const value = useWatch({ control, name });
  const hasValue = forceVisible || (typeof value === 'string' && value.length > 0);

  if (disabled || !hasValue) {
    return null;
  }

  return (
    <button
      type="button"
      tabIndex={-1}
      aria-label={label}
      onClick={() => {
        onClear();
        document.getElementById(inputId)?.focus();
      }}
      className="text-muted-foreground hover:bg-muted hover:text-foreground ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-transform duration-100 active:scale-95 active:opacity-70">
      <X className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
};

export const ClientFormFields: React.FC<IClientFormFieldsProps> = ({
  disabled = false,
  formFields,
  defaultCountry,
}) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('booking.form');
  const tCommon = useTranslations('common.actions');
  const phoneLabels = PHONE_LABELS[locale];
  const clearLabel = tCommon('clear');

  const [phoneDefaultCountry, setPhoneDefaultCountry] = useState<CountryCode | undefined>(
    defaultCountry
  );
  const [selectedCountry, setSelectedCountry] = useState<CountryCode | undefined>(defaultCountry);
  const [phoneResetKey, setPhoneResetKey] = useState(0);

  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<IClientFormInput, unknown, IClientFormData>();

  const birthdayInputRef = useMask({
    mask: '__.__.____',
    replacement: { _: /\d/ },
  });

  const allFields = (formFields ?? DEFAULT_FORM_FIELDS).filter((field) => field.isVisible);
  const lastNameField = allFields.find((field) => field.type === 'last_name');
  const customFields = allFields.filter(
    (field) => field.type !== 'comment' && field.type !== 'last_name'
  );
  const commentField = allFields.find((field) => field.type === 'comment');

  const birthdayRegistration = register('birthday');
  const phonePlaceholder =
    (selectedCountry
      ? getExampleNumber(selectedCountry, examples)?.formatInternational()
      : undefined) ?? t('phonePlaceholder');

  const clearField = (name: keyof IClientFormInput) => {
    setValue(name, '', { shouldValidate: true, shouldDirty: true });
  };

  return (
    <>
      <fieldset
        disabled={disabled}
        className="border-border bg-card flex flex-col overflow-hidden rounded-2xl border-[0.5px] transition-opacity disabled:opacity-75">
        {/* Core Field: First Name */}
        <div className="border-border focus-within:bg-muted/50 flex flex-col border-b px-4 py-2.5 transition-colors">
          <label
            htmlFor="client_first_name_input"
            className="text-muted-foreground mb-1 cursor-pointer text-[11px] font-semibold tracking-wider uppercase">
            {t('firstNameLabel')} <span className="text-destructive">*</span>
          </label>
          <div className="flex items-center">
            <input
              id="client_first_name_input"
              type="text"
              autoComplete="given-name"
              autoCapitalize="words"
              placeholder={t('firstNamePlaceholder')}
              aria-invalid={Boolean(errors.firstName)}
              className="text-foreground placeholder-muted-foreground/60 min-w-0 flex-1 bg-transparent text-sm outline-none"
              {...register('firstName')}
            />
            <FieldClearButton
              control={control}
              name="firstName"
              inputId="client_first_name_input"
              disabled={disabled}
              label={clearLabel}
              onClear={() => clearField('firstName')}
            />
          </div>
          <FieldError message={errors.firstName?.message} />
        </div>

        {/* Dynamic Field: Last Name */}
        {lastNameField ? (
          <div className="border-border focus-within:bg-muted/50 flex flex-col border-b px-4 py-2.5 transition-colors">
            <label
              htmlFor="client_last_name_input"
              className="text-muted-foreground mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
              {t('lastNameLabel')}{' '}
              {lastNameField.isRequired ? <span className="text-destructive">*</span> : null}
            </label>
            <div className="flex items-center">
              <input
                id="client_last_name_input"
                type="text"
                autoComplete="family-name"
                autoCapitalize="words"
                placeholder={t('lastNamePlaceholder')}
                aria-invalid={Boolean(errors.lastName)}
                className="text-foreground placeholder-muted-foreground/60 min-w-0 flex-1 bg-transparent text-sm outline-none"
                {...register('lastName')}
              />
              <FieldClearButton
                control={control}
                name="lastName"
                inputId="client_last_name_input"
                disabled={disabled}
                label={clearLabel}
                onClear={() => clearField('lastName')}
              />
            </div>
            <FieldError message={errors.lastName?.message} />
          </div>
        ) : null}

        {/* Core Field: Phone */}
        <div
          className={`flex flex-col px-4 py-2.5 ${
            customFields.length > 0 ? 'border-border border-b' : ''
          } focus-within:bg-muted/50 transition-colors`}>
          <label
            htmlFor="phone_number_input"
            className="text-muted-foreground mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
            {t('phoneLabel')} <span className="text-destructive">*</span>
          </label>
          <div className="flex items-center">
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field }) => (
                <PhoneInput
                  id="phone_number_input"
                  name={field.name}
                  defaultCountry={phoneDefaultCountry}
                  countryOptionsOrder={['UA', 'PL', 'DE', 'CZ', 'GB', 'US', '|', '...']}
                  labels={phoneLabels}
                  international
                  internationalIcon={Globe}
                  reset={phoneResetKey}
                  disabled={disabled}
                  autoComplete="tel"
                  placeholder={phonePlaceholder}
                  className="flex min-w-0 flex-1 items-center gap-1.5 bg-transparent"
                  onCountryChange={(country) => {
                    setSelectedCountry(country);
                  }}
                  numberInputProps={{
                    inputMode: 'tel',
                    'aria-invalid': Boolean(errors.phoneNumber),
                    className:
                      'text-foreground placeholder-muted-foreground/60 w-full border-none bg-transparent p-0 text-sm outline-none focus:ring-0',
                    onPaste: (event: React.ClipboardEvent<HTMLInputElement>) => {
                      const pastedText = event.clipboardData.getData('text');
                      const activeCountry = selectedCountry ?? defaultCountry;
                      const parsed = createPhoneNumberSchema(activeCountry).safeParse(pastedText);
                      if (parsed.success) {
                        event.preventDefault();
                        field.onChange(parsed.data);
                      }
                    },
                  }}
                  value={field.value || undefined}
                  onBlur={field.onBlur}
                  onChange={(value) => field.onChange(value ?? '')}
                />
              )}
            />
            <FieldClearButton
              control={control}
              name="phoneNumber"
              inputId="phone_number_input"
              disabled={disabled}
              label={clearLabel}
              forceVisible={Boolean(selectedCountry)}
              onClear={() => {
                clearField('phoneNumber');
                setPhoneDefaultCountry(undefined);
                setSelectedCountry(undefined);
                setPhoneResetKey((prev) => prev + 1);
              }}
            />
          </div>
          <FieldError message={errors.phoneNumber?.message} />
        </div>

        {/* Dynamic Custom Fields */}
        {customFields.map((field, index) => {
          const isLast = index === customFields.length - 1;
          const borderClass = isLast ? '' : 'border-border border-b';

          if (field.type === 'instagram') {
            return (
              <div
                key="instagram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} focus-within:bg-muted/50 transition-colors`}>
                <label
                  htmlFor="instagram_username_input"
                  className="text-muted-foreground mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
                  {t('instagramLabel')}{' '}
                  {field.isRequired ? <span className="text-destructive">*</span> : null}
                </label>
                <div className="flex items-center">
                  <input
                    id="instagram_username_input"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder={t('instagramPlaceholder')}
                    aria-invalid={Boolean(errors.instagramUsername)}
                    className="text-foreground placeholder-muted-foreground/60 min-w-0 flex-1 border-none bg-transparent p-0 text-sm outline-none focus:ring-0"
                    {...register('instagramUsername')}
                  />
                  <FieldClearButton
                    control={control}
                    name="instagramUsername"
                    inputId="instagram_username_input"
                    disabled={disabled}
                    label={clearLabel}
                    onClear={() => clearField('instagramUsername')}
                  />
                </div>
                <FieldError message={errors.instagramUsername?.message} />
              </div>
            );
          }

          if (field.type === 'telegram') {
            return (
              <div
                key="telegram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} focus-within:bg-muted/50 transition-colors`}>
                <label
                  htmlFor="telegram_username_input"
                  className="text-muted-foreground mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
                  {t('telegramLabel')}{' '}
                  {field.isRequired ? <span className="text-destructive">*</span> : null}
                </label>
                <div className="flex items-center">
                  <input
                    id="telegram_username_input"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder={t('telegramPlaceholder')}
                    aria-invalid={Boolean(errors.telegramUsername)}
                    className="text-foreground placeholder-muted-foreground/60 min-w-0 flex-1 border-none bg-transparent p-0 text-sm outline-none focus:ring-0"
                    {...register('telegramUsername')}
                  />
                  <FieldClearButton
                    control={control}
                    name="telegramUsername"
                    inputId="telegram_username_input"
                    disabled={disabled}
                    label={clearLabel}
                    onClear={() => clearField('telegramUsername')}
                  />
                </div>
                <FieldError message={errors.telegramUsername?.message} />
              </div>
            );
          }

          if (field.type === 'birthday') {
            return (
              <div
                key="birthday"
                className={`flex flex-col px-4 py-2.5 ${borderClass} focus-within:bg-muted/50 transition-colors`}>
                <label
                  htmlFor="birthday_input"
                  className="text-muted-foreground mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
                  {t('birthdayLabel')}{' '}
                  {field.isRequired ? <span className="text-destructive">*</span> : null}
                </label>
                <div className="flex items-center">
                  <input
                    id="birthday_input"
                    type="text"
                    inputMode="numeric"
                    placeholder={t('birthdayPlaceholder')}
                    autoComplete="off"
                    aria-invalid={Boolean(errors.birthday)}
                    className="text-foreground placeholder-muted-foreground/60 min-w-0 flex-1 border-none bg-transparent p-0 text-sm outline-none focus:ring-0"
                    {...birthdayRegistration}
                    ref={(el) => {
                      if (el) {
                        birthdayInputRef.current = el;
                      }
                      birthdayRegistration.ref(el);
                    }}
                  />
                  <FieldClearButton
                    control={control}
                    name="birthday"
                    inputId="birthday_input"
                    disabled={disabled}
                    label={clearLabel}
                    onClear={() => clearField('birthday')}
                  />
                </div>
                <FieldError message={errors.birthday?.message} />
              </div>
            );
          }

          return null;
        })}
      </fieldset>

      {/* Comment Field */}
      {commentField ? (
        <div
          className={`border-border bg-card focus-within:bg-muted/50 flex flex-col rounded-2xl border-[0.5px] px-4 py-3 transition-colors transition-opacity ${disabled ? 'opacity-75' : ''}`}>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="comment_input"
              className="text-muted-foreground flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
              {t('commentLabel')}{' '}
              {commentField.isRequired ? <span className="text-destructive">*</span> : null}
            </label>
            <FieldClearButton
              control={control}
              name="comment"
              inputId="comment_input"
              disabled={disabled}
              label={clearLabel}
              onClear={() => clearField('comment')}
            />
          </div>
          <textarea
            id="comment_input"
            rows={4}
            disabled={disabled}
            autoComplete="off"
            autoCapitalize=""
            spellCheck={false}
            placeholder={t('commentPlaceholder')}
            aria-invalid={Boolean(errors.comment)}
            className="text-foreground placeholder-muted-foreground/60 w-full resize-none border-none bg-transparent p-0 text-sm outline-none focus:ring-0 disabled:cursor-not-allowed"
            {...register('comment')}
          />
          <FieldError message={errors.comment?.message} />
        </div>
      ) : null}
    </>
  );
};
