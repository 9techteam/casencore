'use client';

import { useState } from 'react';

const timelines = [
  'Within 2 weeks',
  'Within 1 month',
  'Next quarter / planning stage',
  'Ongoing / phased rollout',
] as const;

export function OfficePlanner({ whatsappNumber }: { whatsappNumber: string }) {
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [city, setCity] = useState('');
  const [timeline, setTimeline] = useState<string>(timelines[0]);
  const [officeCount, setOfficeCount] = useState('5');
  const [devCount, setDevCount] = useState('0');
  const [creativeCount, setCreativeCount] = useState('0');
  const [notes, setNotes] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const parsedOffice = Math.max(0, Number.parseInt(officeCount || '0', 10) || 0);
  const parsedDev = Math.max(0, Number.parseInt(devCount || '0', 10) || 0);
  const parsedCreative = Math.max(0, Number.parseInt(creativeCount || '0', 10) || 0);
  const totalPcs = parsedOffice + parsedDev + parsedCreative;

  const brief = [
    'Hi CaseNCore, I’d like to discuss an office PC setup / rollout.',
    '',
    `Company: ${company.trim() || 'Not specified'}`,
    `Contact person: ${contactName.trim() || 'Not specified'}`,
    `City: ${city.trim() || 'Not specified'}`,
    `Target timeline: ${timeline}`,
    '',
    `Estimated PCs (${totalPcs} total):`,
    `- Everyday office / admin PCs: ${parsedOffice}`,
    `- Developer / engineering workstations: ${parsedDev}`,
    `- Design / video / 3D workstations: ${parsedCreative}`,
    '',
    `Software, monitors, or budget notes: ${notes.trim() || 'Will discuss on chat/call'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(brief)}`;

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopyStatus('Rollout brief copied to clipboard.');
    } catch {
      setCopyStatus('Could not copy automatically. Select the brief text to copy it manually.');
    }
  }

  return (
    <div className="rollout-planner">
      <div className="rollout-form">
        <div className="rollout-row">
          <label className="rollout-field">
            Company or team name
            <input
              type="text"
              value={company}
              maxLength={100}
              placeholder="e.g. Northstar Studio"
              onChange={(event) => {
                setCompany(event.target.value);
                setCopyStatus('');
              }}
            />
          </label>
          <label className="rollout-field">
            Your name
            <input
              type="text"
              value={contactName}
              maxLength={80}
              placeholder="e.g. Ali Raza"
              onChange={(event) => {
                setContactName(event.target.value);
                setCopyStatus('');
              }}
            />
          </label>
        </div>

        <div className="rollout-row">
          <label className="rollout-field">
            City
            <input
              type="text"
              value={city}
              maxLength={60}
              placeholder="e.g. Lahore / Karachi / Islamabad"
              onChange={(event) => {
                setCity(event.target.value);
                setCopyStatus('');
              }}
            />
          </label>
          <label className="rollout-field">
            Target timeline
            <select
              value={timeline}
              onChange={(event) => {
                setTimeline(event.target.value);
                setCopyStatus('');
              }}
            >
              {timelines.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="rollout-counts">
          <p className="rollout-counts-title">Approximate PCs by role</p>
          <div className="rollout-counts-grid">
            <label className="rollout-field">
              Office / Admin
              <input
                type="number"
                min={0}
                max={500}
                value={officeCount}
                onChange={(event) => {
                  setOfficeCount(event.target.value);
                  setCopyStatus('');
                }}
              />
            </label>
            <label className="rollout-field">
              Developers
              <input
                type="number"
                min={0}
                max={500}
                value={devCount}
                onChange={(event) => {
                  setDevCount(event.target.value);
                  setCopyStatus('');
                }}
              />
            </label>
            <label className="rollout-field">
              Design / 3D / Video
              <input
                type="number"
                min={0}
                max={500}
                value={creativeCount}
                onChange={(event) => {
                  setCreativeCount(event.target.value);
                  setCopyStatus('');
                }}
              />
            </label>
          </div>
        </div>

        <label className="rollout-field">
          Software, monitors, or existing parts to reuse
          <textarea
            value={notes}
            maxLength={600}
            placeholder="Share key software (e.g. AutoCAD, Premiere, Docker, ERP), whether you also need monitors/UPS, or your rough per-PC budget."
            onChange={(event) => {
              setNotes(event.target.value);
              setCopyStatus('');
            }}
          />
        </label>
      </div>

      <div className="rollout-preview">
        <h3>Your rollout brief ({totalPcs} {totalPcs === 1 ? 'PC' : 'PCs'})</h3>
        <p className="rollout-preview-note">
          Send this summary directly on WhatsApp to start a consultation, or copy it to share with your team.
        </p>
        <label className="sr-only" htmlFor="office-rollout-brief">
          Generated office rollout brief
        </label>
        <textarea id="office-rollout-brief" readOnly rows={13} value={brief} />
        <div className="rollout-actions">
          <a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Send brief on WhatsApp
          </a>
          <button className="button button-secondary" type="button" onClick={copyBrief}>
            Copy brief
          </button>
        </div>
        <p className="rollout-status" role="status">
          {copyStatus}
        </p>
      </div>
    </div>
  );
}
