/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CredentialsContactSection } from './components/CredentialsContactSection';
import { Header } from './components/Header';
import { HeroAboutSection } from './components/HeroAboutSection';
import { SkillsProjectsSection } from './components/SkillsProjectsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main id="top" className="flex-1 w-full">
        {/* UPPER DARK HALF: Hero & About Me */}
        <HeroAboutSection />

        {/* Animated 4-color Divider Transitioning Dark -> Light */}
        <div className="spectrum-line" aria-hidden="true" />

        {/* LOWER LIGHT HALF: Skills, Projects, Education, Certifications, Contact */}
        <div className="bg-gl-bg text-gl-text">
          <div className="w-full px-6 sm:px-10 lg:px-14 pt-14 pb-20">
            <SkillsProjectsSection />
            <CredentialsContactSection />
          </div>
        </div>
      </main>
    </div>
  );
}
