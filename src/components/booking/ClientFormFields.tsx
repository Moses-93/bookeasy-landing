'use client';

import React, { useState } from 'react';

import { useMask } from '@react-input/mask';
import { AsYouType } from 'libphonenumber-js';

import { DEFAULT_FORM_FIELDS, getCountryFlagEmoji, type IFormField } from '@/lib/types';

interface IClientFormFieldsProps {
  disabled?: boolean;
  formFields?: IFormField[] | null;
}

/**
 * Render client contact information form fields.
 *
 * @param props - Component properties.
 * @param props.disabled - Whether the form fields are disabled.
 * @param props.formFields - List of master form field settings.
 * @returns Fragment with a main fieldset and an optional standalone comment field.
 */
export const ClientFormFields: React.FC<IClientFormFieldsProps> = ({
  disabled = false,
  formFields,
}) => {
  const [phone, setPhone] = useState('');
  const birthdayInputRef = useMask({
    mask: '__.__.____',
    replacement: { _: /\d/ },
  });

  const asYouType = phone ? new AsYouType() : null;
  if (asYouType && phone) {
    asYouType.input(phone);
  }
  const flag = asYouType ? getCountryFlagEmoji(asYouType.getCountry()) : '';

  const allFields = (formFields ?? DEFAULT_FORM_FIELDS).filter((field) => field.isVisible);
  const lastNameField = allFields.find((field) => field.type === 'last_name');
  const customFields = allFields.filter(
    (field) => field.type !== 'comment' && field.type !== 'last_name'
  );
  const commentField = allFields.find((field) => field.type === 'comment');

  return (
    <>
      <fieldset
        disabled={disabled}
        className="flex flex-col overflow-hidden rounded-2xl border-[0.5px] border-slate-200/50 bg-white transition-opacity disabled:opacity-75">
        {/* Core Field: First Name */}
        <div className="flex flex-col border-b border-slate-100 px-4 py-2.5 transition-colors focus-within:bg-slate-50/50">
          <label
            htmlFor="client_first_name_input"
            className="mb-1 cursor-pointer text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Ім&apos;я <span className="text-red-500">*</span>
          </label>
          <input
            id="client_first_name_input"
            type="text"
            name="firstName"
            autoComplete="given-name"
            autoCapitalize="words"
            required
            placeholder="Ваше ім'я"
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
          />
        </div>

        {/* Dynamic Field: Last Name */}
        {lastNameField ? (
          <div className="flex flex-col border-b border-slate-100 px-4 py-2.5 transition-colors focus-within:bg-slate-50/50">
            <label
              htmlFor="client_last_name_input"
              className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Прізвище {lastNameField.isRequired ? <span className="text-red-500">*</span> : null}
            </label>
            <input
              id="client_last_name_input"
              type="text"
              name="lastName"
              autoComplete="family-name"
              autoCapitalize="words"
              placeholder="Ваше прізвище"
              required={lastNameField.isRequired}
              className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 outline-none"
            />
          </div>
        ) : null}

        {/* Core Field: Phone */}
        <div
          className={`flex flex-col px-4 py-2.5 ${
            customFields.length > 0 ? 'border-b border-slate-100' : ''
          } transition-colors focus-within:bg-slate-50/50`}>
          <label
            htmlFor="phone_number_input"
            className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Телефон <span className="text-red-500">*</span>
          </label>
          <div className="relative flex w-full items-center bg-transparent">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 flex items-center gap-1.5 select-none">
              {flag ? <span className="text-base leading-none">{flag}</span> : null}
              <span className="text-sm font-semibold text-slate-400">+</span>
            </div>

            <input
              id="phone_number_input"
              type="tel"
              name="phoneNumber"
              autoComplete="tel"
              inputMode="numeric"
              maxLength={15}
              required
              className={`w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 transition-all duration-200 ease-out outline-none focus:ring-0 ${
                flag ? 'pl-11' : 'pl-4'
              }`}
              value={phone.replace(/^\+/, '')}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '').slice(0, 15);
                setPhone(digits ? `+${digits}` : '');
              }}
            />
          </div>
        </div>

        {/* Dynamic Custom Fields */}
        {customFields.map((field, index) => {
          const isLast = index === customFields.length - 1;
          const borderClass = isLast ? '' : 'border-b border-slate-100';

          if (field.type === 'instagram') {
            return (
              <div
                key="instagram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="instagram_username_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Instagram {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <div className="flex w-full items-center bg-transparent">
                  <span
                    aria-hidden="true"
                    className="mr-1 shrink-0 text-sm text-slate-400 select-none">
                    @
                  </span>
                  <input
                    id="instagram_username_input"
                    type="text"
                    name="instagramUsername"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="username"
                    required={field.isRequired}
                    className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                  />
                </div>
              </div>
            );
          }

          if (field.type === 'telegram') {
            return (
              <div
                key="telegram"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="telegram_username_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Telegram {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <div className="flex w-full items-center bg-transparent">
                  <span
                    aria-hidden="true"
                    className="mr-1 shrink-0 text-sm text-slate-400 select-none">
                    @
                  </span>
                  <input
                    id="telegram_username_input"
                    type="text"
                    name="telegramUsername"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="username"
                    required={field.isRequired}
                    className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                  />
                </div>
              </div>
            );
          }

          if (field.type === 'birthday') {
            return (
              <div
                key="birthday"
                className={`flex flex-col px-4 py-2.5 ${borderClass} transition-colors focus-within:bg-slate-50/50`}>
                <label
                  htmlFor="birthday_input"
                  className="mb-1 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Дата народження{' '}
                  {field.isRequired ? <span className="text-red-500">*</span> : null}
                </label>
                <input
                  ref={birthdayInputRef}
                  id="birthday_input"
                  type="text"
                  name="birthday"
                  inputMode="numeric"
                  placeholder="15.05 або 15.05.1995"
                  autoComplete="off"
                  required={field.isRequired}
                  className="w-full border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0"
                />
              </div>
            );
          }

          return null;
        })}
      </fieldset>

      {/* Comment Field */}
      {commentField ? (
        <div
          className={`flex flex-col rounded-2xl border-[0.5px] border-slate-200/50 bg-white px-4 py-3 transition-colors transition-opacity focus-within:bg-slate-50/50 ${disabled ? 'opacity-75' : ''}`}>
          <label
            htmlFor="comment_input"
            className="mb-1.5 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
            Коментар {commentField.isRequired ? <span className="text-red-500">*</span> : null}
          </label>
          <textarea
            id="comment_input"
            name="comment"
            rows={4}
            disabled={disabled}
            autoComplete="off"
            autoCapitalize=""
            spellCheck={false}
            placeholder="Додайте коментар"
            required={commentField.isRequired}
            className="w-full resize-none border-none bg-transparent p-0 text-sm text-slate-900 placeholder-slate-400 outline-none focus:ring-0 disabled:cursor-not-allowed"
          />
        </div>
      ) : null}
    </>
  );
};
