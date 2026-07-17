import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const STATIC_ALERTS = [
  "⚠️ MOBILIZATION DEADLINE: If the demands are completed before 20 July, a massive celebratory assembly will gather at Jantar Mantar; if not, the protests there will grow to historic, huge numbers!",
  "Aarav S. from Lucknow just signed the Exam Reform Petition.",
  "Anonymous student from Kota posted a new story on Voice Wall.",
  "120 remote supporters lit virtual candles for Bihar Protest Site.",
  "Student delegation submitted a pre-draft letter in Mumbai South.",
  "Priya V. from DU uploaded a live ground report in Creator Corner.",
  "Petition for strict leaker penalties crossed 87,400 signatures!",
  "Aspirant from Sikar checked their Rights using the Explainer Cards.",
  "Someone in Bangalore South emailed MP regarding exam safety logs.",
  "Kerala student union joins solidarity movement with offline campaign.",
  "Weekly Youth Pulse Poll crossed 12,000 community votes."
];

export default function GroundTicker() {
  const [alerts, setAlerts] = useState<string[]>(STATIC_ALERTS);

  useEffect(() => {
    // Periodically insert dynamic simulated alerts to make the site feel alive!
    const names = ["Ishaan", "Meera", "Kabir", "Neha", "Rohit", "Tanvi", "Siddharth", "Anjali", "Varun", "Riya"];
    const cities = ["Pune", "Jaipur", "Allahabad", "Indore", "Ahmedabad", "Kolkata", "Guwahati", "Hyderabad", "Chandigarh", "Ranchi"];
    const actions = [
      "just signed the accountability petition.",
      "posted an anonymous message on the Voice Wall.",
      "sent an automated letter to their local MP.",
      "joined the virtual solidarity line for Jantar Mantar.",
      "upvoted Priyanka Das' ground report on Telegram syndicates.",
      "shared a generated petition card to WhatsApp.",
      "downloaded a customized Quote Card for Instagram.",
      "cast their vote on the legislative regulation poll."
    ];

    const interval = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const newAlert = `⚡ ${name} from ${city} ${action}`;

      setAlerts(prev => {
        const next = [...prev];
        next.pop();
        next.unshift(newAlert);
        return next;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-150 border-b border-slate-200 py-3 overflow-hidden select-none">
      <div className="flex items-center max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 px-4 shrink-0 border-r border-slate-200 mr-4">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-pulse"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">Live Activity</span>
        </div>
        <div className="relative w-full h-5 overflow-hidden flex items-center">
          <div className="flex space-x-12 animate-marquee whitespace-nowrap">
            {alerts.slice(0, 5).map((alert, i) => (
              <span key={i} className="inline-flex items-center text-xs font-semibold text-slate-700 uppercase tracking-wide">
                <span className="text-indigo-600 font-bold mr-2.5">✦</span>
                {alert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
