import { useState } from 'react';
import { sanitizeText } from '../../utils/sanitize';

function ContactForm({ artisan }) {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setStatus('loading');

    const payload = {
      name: sanitizeText(formData.name).slice(0, 100),
      subject: sanitizeText(formData.subject).slice(0, 150),
      message: sanitizeText(formData.message).slice(0, 2000),
      to: artisan.email
    };

    if (!payload.name || !payload.subject || !payload.message) {
      setError('Merci de remplir tous les champs du formulaire.');
      setStatus('error');
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Échec de l’envoi.');
      }

      setStatus('success');
      setFormData({
        name: '',
        subject: '',
        message: ''
      });
    } catch {
      setError('Le message n’a pas pu être envoyé pour le moment.');
      setStatus('error');
    }
  }

  return (
    <section className="contact-form-section">
      <h2 className="h3 mb-3">Contacter cet artisan</h2>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label" htmlFor="name">
            Nom
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            required
            maxLength="100"
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="subject">
            Objet
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            className="form-control"
            value={formData.subject}
            onChange={handleChange}
            required
            maxLength="150"
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className="form-control"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            maxLength="2000"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
          {status === 'loading' ? 'Envoi en cours…' : 'Envoyer le message'}
        </button>

        {status === 'success' && (
          <p className="mt-3 text-success" role="status">
            Votre message a bien été envoyé à {artisan.name}.
          </p>
        )}

        {status === 'error' && error && (
          <p className="mt-3 text-danger" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactForm;