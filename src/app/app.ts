import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

import { Home } from './sections/home/home';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Experience } from './sections/experience/experience';
import { Projects } from './sections/projects/projects';
import { Education } from './sections/education/education';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Footer,
    Home,
    About,
    Skills,
    Experience,
    Projects,
    Education,
    Contact
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  ngOnInit(): void {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    setTimeout(() => {
      document.getElementById('home')?.scrollIntoView({
        behavior: 'auto',
        block: 'start'
      });
    });
  }
}
