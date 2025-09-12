// import { db } from "@/lib/db";
// import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const [rows] = await db.query(`SELECT * FROM header_links WHERE is_visible = 1 ORDER BY position`);
//     const menu = rows
//       .filter(item => item.parent_id === null)
//       .map(parent => ({
//         id: parent.id,
//         navName: parent.label,
//         navLink: parent.url,
//         has_sup:parent.has_sup,
//         submenu: rows 
//           .filter(child => child.parent_id === parent.id)
//           .map(child => ({ name: child.label, link: child.url })),
//       }));

//     return NextResponse.json(menu);
//   } catch (error) {
//     console.error("Header menu fetch error:", error);
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }




import { db } from '@/lib/db';
import { NextResponse } from 'next/server';


// Utility to normalize labels
function normalizeLabel(label) {
  return label?.toLowerCase().replace(/\s+/g, '');
}

export async function GET() {
  try {
    // Fetch header_links (parents + children)
    const [headerRows] = await db.query(`
      SELECT * FROM header_links WHERE is_visible = 1 ORDER BY position
    `);

    // Fetch pages to add as submenu (matched by menu_position)
    const [pageRows] = await db.query(`
      SELECT title, slug, menu_position FROM pages
    `);

    // Build the menu structure
    const menu = headerRows
      .filter(item => item.parent_id === null)
      .map(parent => {
        const submenuItems = [];

        // Add submenu from header_links (child items)
        const childLinks = headerRows.filter(child => child.parent_id === parent.id);
        for (const child of childLinks) {
          submenuItems.push({
            name: child.label,
            link: child.url
          });
        }

         const normalizedParentLabel = normalizeLabel(parent.label);
        // Add submenu from pages.menu_position
        const matchingPages = pageRows.filter(
          // page => page.menu_position?.toLowerCase() === parent.label?.toLowerCase()
          page => normalizeLabel(page.menu_position) === normalizedParentLabel
        );
        for (const page of matchingPages) {
          submenuItems.push({
            name: page.title,
            link: `/${page.slug}`
          });
        }

        return {
          id: parent.id,
          navName: parent.label,
          navLink: parent.url,
          has_sup: parent.has_sup,
          submenu: submenuItems
        };
      });

    return NextResponse.json(menu);
  } catch (error) {
    console.error("Header menu fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

 

// import { db } from '@/lib/db';
// import { NextResponse } from 'next/server';

// export async function GET() {
//   try {
//     const [rows] = await db.query(`
//       SELECT
//         h.id AS header_id,
//         h.label AS navName,
//         h.url AS navLink,
//         h.has_sup,
//         p.title AS pageTitle,
//         p.slug AS pageSlug
//       FROM header_links h
//       LEFT JOIN pages p
//         ON LOWER(p.menu_position) = LOWER(h.label)
//       ORDER BY h.position, p.title;
//     `);

//     const menuMap = {};

//     for (const row of rows) {
//       const {
//         header_id,
//         navName,
//         navLink,
//         has_sup,
//         pageTitle,
//         pageSlug
//       } = row;

//       if (!menuMap[header_id]) {
//         menuMap[header_id] = {
//           id: header_id,
//           navName,
//           navLink,
//           has_sup,
//           submenu: []
//         };
//       }

//       if (pageTitle && pageSlug) {
//         menuMap[header_id].submenu.push({
//           name: pageTitle,
//           link: `/${pageSlug}`
//         });
//       }
//     }

//     return NextResponse.json(Object.values(menuMap));
//   } catch (error) {
//     console.error('/api/header error:', error);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }
