
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

  contactDetails = [
    {
      icon: '✉',
      title: 'EMAIL US',
      value: 'hello@aquavista.com',
      description: 'Send us your questions and ideas.',
      link: 'mailto:hello@aquavista.com'
    },
    {
      icon: '◎',
      title: 'OUR WORLD',
      value: 'The Blue Planet',
      description: 'Inspired by oceans around the world.',
      link: 'https://www.google.com/maps/search/ocean'
    },
    {
      icon: '◷',
      title: 'RESPONSE TIME',
      value: 'Within 24–48 Hours',
      description: 'We aim to get back to you as soon as possible.',
      link: 'mailto:hello@aquavista.com'
    }
  ];

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitted = false;

  sendMessage(form: NgForm): void {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const subject = encodeURIComponent(this.formData.subject);

    const body = encodeURIComponent(
      `Name: ${this.formData.name}\n` +
      `Email: ${this.formData.email}\n\n` +
      `Message:\n${this.formData.message}`
    );

    const mailtoLink =
      `mailto:hello@aquavista.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;

    this.submitted = true;
  }

  resetForm(form: NgForm): void {
    form.resetForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    this.submitted = false;
  }

}
