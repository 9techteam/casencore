'use client';

import { useState, type FormEvent } from 'react';

const inquiryTypes = [
  'New custom PC build',
  'Single component / price check',
  'Upgrade an existing PC',
  'Office / team PC setup',
] as const;

const workloads = [
  'Gaming',
  'Video editing & 3D rendering',
  'Software development / AI',
  'Home & everyday office work',
  'Mixed / not sure yet',
] as const;

const preferredChannels = [
  'WhatsApp chat',
  'Phone call',
  'Either WhatsApp or call',
] as const;

const componentTiers = [
  'Balanced Branded (Global brands)',
  'Value-Engineered (Budget focus)',
  'Flagship / Studio Grade',
  'Open to recommendation',
] as const;

export function ConsultationForm({
  whatsappNumber,
  phoneHref,
  displayPhoneNumber,
  initialType,
}: {
  whatsappNumber: string;
  phoneHref: string;
  displayPhoneNumber: string;
  initialType?: string;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [inquiryType, setInquiryType] = useState<string>(
    initialType && inquiryTypes.includes(initialType as (typeof inquiryTypes)[number])
      ? initialType
      : inquiryTypes[0],
  );
  const [workload, setWorkload] = useState<string>(workloads[0]);
  const [componentTier, setComponentTier] = useState<string>(componentTiers[0]);
  const [preferredChannel, setPreferredChannel] = useState<string>(preferredChannels[0]);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');
  const [existingParts, setExistingParts] = useState('');
  const [currentCpu, setCurrentCpu] = useState('');
  const [currentBoard, setCurrentBoard] = useState('');
  const [currentRam, setCurrentRam] = useState('');
  const [currentGpu, setCurrentGpu] = useState('');
  const [currentPsu, setCurrentPsu] = useState('');
  const [currentCase, setCurrentCase] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [prepared, setPrepared] = useState(false);

  const isUpgrade = inquiryType === 'Upgrade an existing PC';
  const upgradeSpecs = [
    currentCpu.trim() ? `- Current CPU: ${currentCpu.trim()}` : '',
    currentBoard.trim() ? `- Current Motherboard: ${currentBoard.trim()}` : '',
    currentRam.trim() ? `- Current RAM: ${currentRam.trim()}` : '',
    currentGpu.trim() ? `- Current GPU: ${currentGpu.trim()}` : '',
    currentPsu.trim() ? `- Power Supply: ${currentPsu.trim()}` : '',
    currentCase.trim() ? `- PC Case: ${currentCase.trim()}` : '',
  ].filter(Boolean);

  const summary = [
    'Hi CaseNCore, I’d like a PC consultation.',
    '',
    `Name: ${name.trim() || 'Not specified'}`,
    `Contact number: ${phone.trim() || 'Not specified'}`,
    `City: ${city.trim() || 'Not specified'}`,
    `Preferred contact: ${preferredChannel}`,
    `Inquiry type: ${inquiryType}`,
    `Main use / workload: ${workload}`,
    `Component tier: ${componentTier}`,
    `Estimated budget: ${budget.trim() || 'Looking for guidance'}`,
    '',
    `Games, apps, or parts requested: ${details.trim() || 'Will discuss on chat/call'}`,
    ...(isUpgrade && upgradeSpecs.length > 0 ? ['', 'Current PC specs:', ...upgradeSpecs] : []),
    ...(!isUpgrade && existingParts.trim() ? [`Existing PC parts to reuse/upgrade: ${existingParts.trim()}`] : []),
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so we know who we are speaking with.');
      setStatus('');
      return;
    }
    if (!details.trim() && !(isUpgrade && upgradeSpecs.length > 0)) {
      setError('Tell us briefly what games, apps, or parts you have in mind.');
      setStatus('');
      return;
    }
    setError('');
    setPrepared(true);
    setStatus('Your consultation summary is ready. Send it on WhatsApp or call us directly.');
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setStatus('Consultation summary copied to clipboard.');
    } catch {
      setStatus('Could not copy automatically. Select the summary text to copy it manually.');
    }
  }

  return (
    <div className="inquiry-layout">
      <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="inquiry-row">
          <label className="inquiry-field">
            Your name *
            <input
              type="text"
              required
              value={name}
              maxLength={80}
              placeholder="e.g. Hamza Tariq"
              onChange={(event) => {
                setName(event.target.value);
                setError('');
                setStatus('');
              }}
            />
          </label>
          <label className="inquiry-field">
            Phone or WhatsApp number
            <input
              type="tel"
              value={phone}
              maxLength={30}
              placeholder="e.g. 03XX-XXXXXXX"
              onChange={(event) => {
                setPhone(event.target.value);
                setStatus('');
              }}
            />
          </label>
        </div>

        <div className="inquiry-row">
          <label className="inquiry-field">
            City
            <input
              type="text"
              value={city}
              maxLength={60}
              placeholder="e.g. Lahore / Karachi / Islamabad"
              onChange={(event) => {
                setCity(event.target.value);
                setStatus('');
              }}
            />
          </label>
          <label className="inquiry-field">
            Preferred way to talk
            <select
              value={preferredChannel}
              onChange={(event) => {
                setPreferredChannel(event.target.value);
                setStatus('');
              }}
            >
              {preferredChannels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="inquiry-row">
          <label className="inquiry-field">
            What do you need help with?
            <select
              value={inquiryType}
              onChange={(event) => {
                setInquiryType(event.target.value);
                setStatus('');
              }}
            >
              {inquiryTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="inquiry-field">
            Primary workload
            <select
              value={workload}
              onChange={(event) => {
                setWorkload(event.target.value);
                setStatus('');
              }}
            >
              {workloads.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="inquiry-row">
          <label className="inquiry-field">
            Preferred component tier
            <select
              value={componentTier}
              onChange={(event) => {
                setComponentTier(event.target.value);
                setStatus('');
              }}
            >
              {componentTiers.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="inquiry-field">
            Approximate budget (optional)
            <input
              type="text"
              value={budget}
              maxLength={80}
              placeholder="e.g. Around 200k–250k PKR, or open to guidance"
              onChange={(event) => {
                setBudget(event.target.value);
                setStatus('');
              }}
            />
          </label>
        </div>

        <label className="inquiry-field">
          Main games, software, monitor resolution, or part models *
          <textarea
            required
            value={details}
            maxLength={700}
            placeholder="e.g. 1440p gaming + Premiere Pro editing, or asking price/stock for RTX 4060 and Ryzen 5 7600."
            onChange={(event) => {
              setDetails(event.target.value);
              setError('');
              setStatus('');
            }}
          />
        </label>

        {isUpgrade ? (
          <div className="upgrade-fields">
            <p className="upgrade-fields-title">Current PC specs (share what you know—skip any unknown fields)</p>
            <div className="inquiry-row">
              <label className="inquiry-field">
                Current CPU
                <input
                  type="text"
                  value={currentCpu}
                  maxLength={80}
                  placeholder="e.g. Ryzen 5 3600 / Core i5-10400"
                  onChange={(event) => {
                    setCurrentCpu(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
              <label className="inquiry-field">
                Current Motherboard
                <input
                  type="text"
                  value={currentBoard}
                  maxLength={80}
                  placeholder="e.g. MSI B450M / H410M"
                  onChange={(event) => {
                    setCurrentBoard(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
              <label className="inquiry-field">
                Current RAM
                <input
                  type="text"
                  value={currentRam}
                  maxLength={80}
                  placeholder="e.g. 16 GB DDR4 3200"
                  onChange={(event) => {
                    setCurrentRam(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
              <label className="inquiry-field">
                Current Graphics Card
                <input
                  type="text"
                  value={currentGpu}
                  maxLength={80}
                  placeholder="e.g. GTX 1660 Super / Integrated"
                  onChange={(event) => {
                    setCurrentGpu(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
              <label className="inquiry-field">
                Power Supply (PSU)
                <input
                  type="text"
                  value={currentPsu}
                  maxLength={80}
                  placeholder="e.g. 550W Bronze"
                  onChange={(event) => {
                    setCurrentPsu(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
              <label className="inquiry-field">
                PC Case Model
                <input
                  type="text"
                  value={currentCase}
                  maxLength={80}
                  placeholder="e.g. Mid-tower ATX (or share photo on WhatsApp)"
                  onChange={(event) => {
                    setCurrentCase(event.target.value);
                    setError('');
                    setStatus('');
                  }}
                />
              </label>
            </div>
          </div>
        ) : (
          <label className="inquiry-field">
            Parts you already own (optional — useful for upgrades)
            <input
              type="text"
              value={existingParts}
              maxLength={200}
              placeholder="e.g. Current CPU, motherboard, PSU wattage, or monitor"
              onChange={(event) => {
                setExistingParts(event.target.value);
                setStatus('');
              }}
            />
          </label>
        )}

        {error && (
          <p className="inquiry-error" role="alert">
            {error}
          </p>
        )}

        <div className="inquiry-submit-row">
          <button className="button" type="submit">
            Prepare consultation brief
          </button>
          <a className="text-link" href={phoneHref}>
            Or call {displayPhoneNumber} directly
          </a>
        </div>
      </form>

      <div className="inquiry-summary">
        <h3>{prepared ? 'Ready to send' : 'Live inquiry preview'}</h3>
        <p>
          Fill out the form on the left and send this summary directly on WhatsApp, or call us and share your requirements.
        </p>
        <label className="sr-only" htmlFor="consultation-summary-text">
          Prepared consultation summary
        </label>
        <textarea id="consultation-summary-text" readOnly rows={13} value={summary} />
        <div className="inquiry-summary-actions">
          <a className="button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Send on WhatsApp
          </a>
          <a className="button button-secondary" href={phoneHref}>
            Call {displayPhoneNumber}
          </a>
          <button className="button button-secondary" type="button" onClick={copySummary}>
            Copy summary
          </button>
        </div>
        <p className="inquiry-status" role="status">
          {status}
        </p>
      </div>
    </div>
  );
}
