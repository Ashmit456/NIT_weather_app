import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

import { SectionCard } from './ui/section-card';
import { contact, projectCredits, projectSupervisor, quickLinks, logoUrl } from '@/lib/site-data';

export function DashboardFooter() {
  return (
    <footer className="space-y-6 pb-8">
      <SectionCard className="p-6">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Development Team</p>
            <h3 className="mt-2 text-lg font-semibold text-white">Project Supervisor</h3>
            <p className="mt-3 text-sm text-slate-300">{projectSupervisor}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.24em] text-slate-500">Team Members</p>
            <p className="mt-2 text-sm text-slate-300">Ashmit · Shahrukh</p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Quick Links</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href} className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 transition hover:bg-white/10">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Contact Us</p>
            <div className="mt-3 space-y-3 text-sm text-slate-300">
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-cyan-300" />{contact.location}</p>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2"><Mail className="h-4 w-4 text-cyan-300" />{contact.email}</a>
              <a href={`tel:${contact.phone}`} className="flex items-center gap-2"><Phone className="h-4 w-4 text-cyan-300" />{contact.phone}</a>
              {contact.linkedin ? (
                <a href={contact.linkedin} className="flex items-center gap-2"><Linkedin className="h-4 w-4 text-cyan-300" />LinkedIn Profile</a>
              ) : null}
              {contact.github ? (
                <a href={contact.github} className="flex items-center gap-2"><Github className="h-4 w-4 text-cyan-300" />GitHub Profile</a>
              ) : null}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">System Status</p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-center">
              <StatusBox value="1" label="Active Node" />
              <StatusBox value="24/7" label="Monitoring" />
              <StatusBox value="1" label="Sensors" />
              <StatusBox value="99.8%" label="Uptime" />
            </div>
          </div>
        </div>
      </SectionCard>

      <div className="grid gap-3 text-sm text-slate-400 md:grid-cols-3 md:items-center">
        <div className="flex items-center gap-3">
          <Image src={logoUrl} alt="NIT Delhi logo" width={40} height={40} unoptimized />
          <div>
            <div>© 2026 National Institute of Technology Delhi</div>
            <div className="text-xs text-slate-500">{contact.address}</div>
          </div>
        </div>
        <p className="md:text-center">Project Supervisor: {projectSupervisor}</p>
        <p className="md:text-right">{projectCredits}</p>
      </div>
    </footer>
  );
}

function StatusBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <p className="text-xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
    </div>
  );
}
