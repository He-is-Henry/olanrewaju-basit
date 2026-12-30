// Run once from the project root:  node scripts/apply-blog-edits.mjs
// Safe to run again. Makes three small edits that can't be done by overwriting files.
import fs from "node:fs";

const read = (p) => fs.readFileSync(p, "utf8");
const write = (p, s) => fs.writeFileSync(p, s);
const log = (m) => console.log(m);

// 1) layout.tsx: render <Footer /> on every page
const layoutPath = "src/app/layout.tsx";
if (fs.existsSync(layoutPath)) {
  let s = read(layoutPath);
  if (s.includes("<Footer />")) {
    log("layout.tsx: footer already there, skipped");
  } else {
    if (!s.includes("@/components/Footer")) {
      s = s.replace(/(import \{ Nav \} from "@\/components\/Nav";\r?\n)/, `$1import { Footer } from "@/components/Footer";\n`);
    }
    s = s.replace(/(\{children\}\r?\n)(\s*)/, `$1$2<Footer />\n$2`);
    if (!s.includes("<Footer />")) {
      log("layout.tsx: could not patch automatically. Add `import { Footer } from \"@/components/Footer\";` and put <Footer /> right after {children}.");
    } else {
      write(layoutPath, s);
      log("layout.tsx: added <Footer /> after {children}");
    }
  }
} else log("layout.tsx not found at " + layoutPath);

// 2) page.tsx: remove the old per-page footer so it doesn't show twice
const pagePath = "src/app/page.tsx";
if (fs.existsSync(pagePath)) {
  let s = read(pagePath);
  if (!s.includes("Footer")) {
    log("page.tsx: no footer left, skipped");
  } else {
    s = s.replace(/import \{ Footer \} from "@\/components\/Footer";\r?\n/, "");
    s = s.replace(/\s*<Footer \/>/, "");
    write(pagePath, s);
    log("page.tsx: removed old <Footer />");
  }
  // "From the blog" section after Projects
  s = read(pagePath);
  if (s.includes("<LatestPosts />")) {
    log("page.tsx: LatestPosts already there, skipped");
  } else {
    s = s.replace(/(import \{ Projects \} from "@\/components\/Projects";\r?\n)/, `$1import { LatestPosts } from "@/components/LatestPosts";\n`);
    s = s.replace(/(<Projects \/>\s*<Divider \/>)(\s*)/, `$1$2<LatestPosts />$2`);
    if (s.includes("<LatestPosts />")) {
      write(pagePath, s);
      log("page.tsx: added <LatestPosts /> after Projects");
    } else log("page.tsx: could not add <LatestPosts /> automatically. Import it and put it after the Projects divider.");
  }
}

// Section numbers: Blog is 04, Achievements 05, Contact 06
const connectPath = "src/components/Connect.tsx";
if (fs.existsSync(connectPath)) {
  const c = read(connectPath);
  if (c.includes('index="05" label="Contact"')) {
    write(connectPath, c.replace('index="05" label="Contact"', 'index="06" label="Contact"'));
    log("Connect.tsx: section number 05 -> 06");
  }
}

// 3) favicon: Next only picks up icon.png from inside src/app/
if (fs.existsSync("src/icon.png") && !fs.existsSync("src/app/icon.png")) {
  fs.copyFileSync("src/icon.png", "src/app/icon.png");
  log("icon: copied src/icon.png -> src/app/icon.png (you can delete the old one)");
}
log("Done.");
