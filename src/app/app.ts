import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterSection } from './footer-section/footer-section';
import { HeaderSection } from './header-section/header-section';
import { ContentSection } from "./content-section/content-section";

@Component({
  selector: 'app-root',
  imports: [HeaderSection, RouterOutlet, FooterSection, ContentSection],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('assesment');
}
