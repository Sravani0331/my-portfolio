import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = 'service_0aewwxi';
const EMAILJS_TEMPLATE_ID = 'template_extpack';
const EMAILJS_PUBLIC_KEY = 'NOLJG9_1O3kL7fsj-';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  isSending = false;

  contactFormData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  sendEmail(): void {
    const { name, email, subject, message } = this.contactFormData;

    if (!name || !email || !subject || !message) {
      alert('Please fill in all the fields before sending your message.');
      return;
    }

    this.isSending = true;

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          subject,
          message,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      )
      .then(() => {
        alert('Message sent successfully!');

        this.contactFormData = {
          name: '',
          email: '',
          subject: '',
          message: '',
        };

        this.isSending = false;
      })
      .catch((error) => {
        console.error('Email sending failed:', error);
        alert('Unable to send the message. Please try again.');
        this.isSending = false;
      });
  }
}
