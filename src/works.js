import coinvista from "./assets/coinvista.png";
import alignhr from "./assets/alignhr.png";
import schedio from "./assets/schedio.png";
import pulsemeter from "./assets/pulsemeter.png";
import discos from "./assets/discos.jpg";
import paylink from "./assets/paylink.png";
import dcl from "./assets/dcl.png";
import naija from "./assets/naija.jpg";

export const projects = [
  {
    name: "Schedio",
    desc: "Booking infrastructure that handles availability, scheduling and payments in one flow. No back and forth, no dropped bookings.",
    img: schedio,
    link: "https://use-schedio.vercel.app/me/Basit",
  },
  {
    name: "AlignHR",
    desc: "Full-stack HR platform that puts payroll, attendance, leaves and employee management in one place. Built for teams that move fast.",
    img: alignhr,
    link: "https://align-hr.vercel.app/",
  },
  {
    name: "Nigerian Discos",
    desc: "A live map of Nigeria's power grid, showing how much electricity each DISCO is getting and what GENCOs are producing.",
    img: discos,
    link: "https://discos.basit.com.ng/",
  },
  {
    name: "Ilé Gida Ụlọ",
    desc: "An online exhibition of Nigerian architecture, from earthen palaces to modern towers.",
    img: naija,
    link: "https://naija.basit.com.ng/",
  },
  {
    name: "CoinVista",
    desc: "An advanced crypto dashboard with real time asset tracking, live market analytics and AI powered insights. Built for serious traders.",
    img: coinvista,
    link: "https://coinvista-dashboard.vercel.app/",
  },
  // {
  //   name: "DCL Medical",
  //   desc: "A modern clinic website with an AI chat assistant, WhatsApp appointment booking, and a Sanity-powered CMS for publishing health articles and announcements.",
  //   img: dcl,
  //   link: "https://www.dclmedicalservices.com.ng",
  // },
  // {
  //   name: "PulseMeter (WIP)",
  //   desc: "A CRM built for solar energy businesses. Tracks customers, manages prepaid and postpaid billing, and gives operators full visibility over their entire user base.",
  //   img: pulsemeter,
  //   link: "https://staging-crm-admin-mu.vercel.app",
  // },
  {
    name: "PayLink",
    desc: "AI-powered VTU and bills payment platform handling airtime, data, electricity, and cable subscriptions through a conversational tool-calling layer",
    img: paylink,
    link: "https://paylink.basit.com.ng/",
  },
];
