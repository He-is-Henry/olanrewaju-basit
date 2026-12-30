import type { IconType } from "react-icons";
import {
  SiJavascript, SiTypescript, SiPython, SiHtml5, SiReact, SiNextdotjs, SiVite,
  SiTailwindcss, SiBootstrap, SiExpo, SiNodedotjs, SiExpress, SiNestjs, SiSocketdotio,
  SiJsonwebtokens, SiMongodb, SiMongoose, SiPostgresql, SiPrisma, SiSupabase, SiNeon,
  SiCloudinary, SiFirebase, SiGit, SiPostman, SiVercel, SiNetlify, SiRender,
  SiGooglesearchconsole, SiResend, SiPuppeteer, SiPwa,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { LuServer, LuUpload, LuCreditCard, LuCode } from "react-icons/lu";

/** Stack item name (as written in data/stack.ts) -> icon. Add a line here when you add a tool. */
export const stackIcons: Record<string, IconType> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Python: SiPython,
  HTML: SiHtml5,
  CSS: FaCss3Alt,
  React: SiReact,
  "Next.js": SiNextdotjs,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  "React Native": SiReact,
  Expo: SiExpo,
  "Expo Router": SiExpo,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  NestJS: SiNestjs,
  "Socket.IO": SiSocketdotio,
  "REST APIs": LuServer,
  "JWT Auth": SiJsonwebtokens,
  Multer: LuUpload,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Supabase: SiSupabase,
  Neon: SiNeon,
  Paystack: LuCreditCard,
  Cloudinary: SiCloudinary,
  Firebase: SiFirebase,
  Git: SiGit,
  Postman: SiPostman,
  Vercel: SiVercel,
  Netlify: SiNetlify,
  Render: SiRender,
  "Search Console": SiGooglesearchconsole,
  Resend: SiResend,
  Puppeteer: SiPuppeteer,
  PWA: SiPwa,
};

export const fallbackIcon: IconType = LuCode;
