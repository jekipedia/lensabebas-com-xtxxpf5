import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "lensabebas-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "gallery",
  "theme": "default",
  "colorTheme": "Violaris",
  "colorMode": "light",
  "site": {
    "name": "lensabebas.com",
    "locale": "id",
    "tagline": "Foto perjalanan, potret, dan alam yang menyimpan cerita.",
    "seo": {
      "title": "Lensa Bebas — Fotografi Perjalanan, Potret & Alam",
      "description": "Studio fotografi lepas milik Dewi Lestari. Mengabadikan perjalanan, potret, dan alam dengan pendekatan tenang, jujur, dan personal.",
      "keywords": [
        "fotografi perjalanan",
        "fotografer lepas",
        "potret",
        "foto alam",
        "galeri foto",
        "Lensa Bebas",
        "Dewi Lestari"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#hero": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Fotografi yang menyimpan cerita perjalanan",
              "description": "Lensa Bebas adalah studio fotografi lepas milik Dewi Lestari. Kami mengabadikan lanskap, potret, dan momen sehari-hari dengan pendekatan yang tenang dan jujur, agar setiap bingkai terasa seperti kamu mengingatnya sendiri.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/tentang"
                }
              ]
            }
          ]
        },
        "section#stats": {
          "content": {
            "p.eyebrow": {
              "content": "Lensa Bebas dalam angka"
            },
            "div#stats": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "8+"
                      },
                      "span.description": {
                        "content": "Tahun memotret secara lepas"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "120+"
                      },
                      "span.description": {
                        "content": "Sesi foto dan proyek yang sudah diselesaikan"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "27"
                      },
                      "span.description": {
                        "content": "Kota dan daerah yang pernah dijelajahi"
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "strong.rating": {
                        "content": "3"
                      },
                      "span.description": {
                        "content": "Bidang utama: perjalanan, potret, dan alam"
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Yang kami kerjakan"
            },
            "div#benefits": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Foto perjalanan"
                      },
                      "p.description": {
                        "content": "Dokumentasi perjalanan yang menangkap suasana tempat, bukan sekadar daftar tujuan yang sudah dikunjungi."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Potret personal"
                      },
                      "p.description": {
                        "content": "Sesi potret santai di lokasi pilihanmu, dengan arahan ringan supaya hasilnya tetap terasa seperti kamu."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Alam dan lanskap"
                      },
                      "p.description": {
                        "content": "Pemandangan, tumbuhan, dan detail kecil alam yang sering terlewat ketika kita terburu-buru."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Cetak dan lisensi"
                      },
                      "p.description": {
                        "content": "Berkas siap cetak untuk kebutuhan pribadi maupun konten usaha, lengkap dengan lisensi penggunaan yang jelas."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "div#about": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Di balik lensa",
              "description": "Dewi Lestari memulai dengan satu kamera pinjaman dan kebiasaan berjalan pagi. Kini Lensa Bebas menjadi ruang kerjanya: menerima sesi potret, menemani perjalanan, dan merawat arsip foto alam yang terus bertambah. Studio kami ada di Jl. Cempaka No. 21 dan selalu terbuka untuk ngobrol soal rencana fotomu.",
              "imageUrl": "",
              "actions": []
            }
          ]
        },
        "div#cta": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Punya cerita yang ingin difoto?",
              "description": "Ceritakan rencanamu lewat studio@lensabebas.com atau mampir ke studio di Jl. Cempaka No. 21. Kami biasanya membalas dalam satu sampai dua hari kerja.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/tentang"
                }
              ]
            }
          ]
        }
      },
      "modules": [
        "animations"
      ]
    },
    {
      "id": "gallery",
      "route": "/galeri",
      "label": "Galeri",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Galeri karya",
              "description": "Kumpulan bingkai dari perjalanan, sesi potret, dan hari-hari di alam terbuka. Setiap foto punya cerita singkat tentang tempat, waktu, dan alasannya diambil.",
              "imageUrl": ""
            }
          ]
        },
        "div#gallery": {
          "builder": "grid",
          "isRoot": true,
          "content": {
            "items": [
              {
                "id": "senja-pantai",
                "title": "Senja Pantai",
                "category": "Alam",
                "description": "Garis pantai saat matahari terbenam.",
                "imageUrl": "https://picsum.photos/seed/senja/600/600",
                "tags": "alam, senja"
              },
              {
                "id": "wajah-pasar",
                "title": "Wajah Pasar",
                "category": "Potret",
                "description": "Potret pedagang di pasar pagi.",
                "imageUrl": "https://picsum.photos/seed/pasar/600/600",
                "tags": "potret, pasar"
              }
            ]
          }
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "item",
      "route": "/galeri/:id",
      "label": "Detail",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Detail karya",
              "description": "Halaman ini menampilkan satu foto secara penuh beserta cerita di baliknya: lokasi, waktu pengambilan, dan hal kecil yang membuat momen itu layak disimpan.",
              "imageUrl": ""
            }
          ]
        },
        "div#detail": {
          "builder": "article",
          "isRoot": true,
          "content": []
        }
      }
    },
    {
      "id": "about",
      "route": "/tentang",
      "label": "Tentang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "lensabebas.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Galeri",
                "href": "/galeri"
              },
              {
                "label": "Tentang",
                "href": "/tentang"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Tentang Lensa Bebas",
              "description": "Studio fotografi lepas yang dikelola Dewi Lestari, berbasis di Jl. Cempaka No. 21, kode pos 16670. Kami bekerja untuk orang yang ingin fotonya terasa jujur, bukan dibuat-buat.",
              "imageUrl": ""
            }
          ]
        },
        "div#story": {
          "builder": "article",
          "isRoot": true,
          "content": []
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbyUS78p9gwzMvHU5dxKh9x8iIKv8AGkcVoTi_HMkniQj0Q_npnL4p7Rtv5dgm7stA7_vQ/exec",
      "params": {
        "apiKey": "CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbyUS78p9gwzMvHU5dxKh9x8iIKv8AGkcVoTi_HMkniQj0Q_npnL4p7Rtv5dgm7stA7_vQ/exec",
      "params": {
        "apiKey": "CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"
      }
    },
    {
      "id": "gallery",
      "sheet": "gallery",
      "endpoint": "https://script.google.com/macros/s/AKfycbyUS78p9gwzMvHU5dxKh9x8iIKv8AGkcVoTi_HMkniQj0Q_npnL4p7Rtv5dgm7stA7_vQ/exec",
      "params": {
        "apiKey": "CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "gallery",
      "web-name": "lensabebas.com",
      "web-reason": "menampilkan karya foto perjalanan, potret, dan alam dari seorang fotografer lepas",
      "web-author": "Dewi Lestari",
      "contact-email": "studio@lensabebas.com",
      "contact-company": "Lensa Bebas",
      "address-jalan": "jl. cempaka no.21",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true
    },
    "generatedAt": "2026-12-19T04:52:26.225Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "key")) === "key" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by composite key: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byKey = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const key = String(homepageRow(row, "key") || "").trim();
    if (key) byKey[key] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byKey[entry.key];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}

/** Fills one catalogue list node from its Sheet; baked rows stay on failure/empty. */
async function catalogueHydrate(pages, specs, http) {
  if (!http || !Array.isArray(specs)) return;
  for (const spec of specs) {
    let payload;
    try {
      payload = await http.get(spec.query);
    } catch (error) {
      console.warn("[catalogue]", spec.query && spec.query.sheetName, error);
      continue;
    }
    if (!payload || payload.success === false || !Array.isArray(payload.data) || !payload.data.length) continue;
    const page = pages[spec.route];
    const node = page && page[spec.node];
    if (!node || typeof node !== "object") continue;
    node.content = spec.shape === "items" ? { items: payload.data } : spec.shape === "data" ? { data: payload.data } : payload.data;
  }
}


const assets = {
  modules: {
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/article": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/article.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/grid.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("article", () => ({ path: "@aio-ui/article" }));
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_SEED = {"prefix":"aio:lensabebas-com:0.3.4:2026-12-19T04:52:26.225Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"key":"menu:menu","component":"menu","name":"menu"},{"key":"section:hero","component":"section","name":"hero"},{"key":"section:hero:1","component":"section","name":"Fotografi yang menyimpan cerita perjalanan","text":"Lensa Bebas adalah studio fotografi lepas milik Dewi Lestari. Kami mengabadikan lanskap, potret, dan momen sehari-hari dengan pendekatan yang tenang dan jujur, agar setiap bingkai terasa seperti kamu mengingatnya sendiri."},{"key":"stats","name":"stats"},{"key":"stats:eyebrow","name":"eyebrow","text":"Lensa Bebas dalam angka"},{"key":"stats:stats","name":"stats"},{"key":"stats:stats:item:1","name":"item"},{"key":"stats:stats:item:1:rating","name":"rating","text":"8+"},{"key":"stats:stats:item:1:description","name":"description","text":"Tahun memotret secara lepas"},{"key":"stats:stats:item:2","name":"item"},{"key":"stats:stats:item:2:rating","name":"rating","text":"120+"},{"key":"stats:stats:item:2:description","name":"description","text":"Sesi foto dan proyek yang sudah diselesaikan"},{"key":"stats:stats:item:3","name":"item"},{"key":"stats:stats:item:3:rating","name":"rating","text":"27"},{"key":"stats:stats:item:3:description","name":"description","text":"Kota dan daerah yang pernah dijelajahi"},{"key":"stats:stats:item:4","name":"item"},{"key":"stats:stats:item:4:rating","name":"rating","text":"3"},{"key":"stats:stats:item:4:description","name":"description","text":"Bidang utama: perjalanan, potret, dan alam"},{"key":"benefits","name":"benefits"},{"key":"benefits:eyebrow","name":"eyebrow","text":"Yang kami kerjakan"},{"key":"benefits:benefits","name":"benefits"},{"key":"benefits:benefits:item:1","name":"item"},{"key":"benefits:benefits:item:1:title","name":"title","text":"Foto perjalanan"},{"key":"benefits:benefits:item:1:description","name":"description","text":"Dokumentasi perjalanan yang menangkap suasana tempat, bukan sekadar daftar tujuan yang sudah dikunjungi."},{"key":"benefits:benefits:item:1:media","name":"media"},{"key":"benefits:benefits:item:2","name":"item"},{"key":"benefits:benefits:item:2:title","name":"title","text":"Potret personal"},{"key":"benefits:benefits:item:2:description","name":"description","text":"Sesi potret santai di lokasi pilihanmu, dengan arahan ringan supaya hasilnya tetap terasa seperti kamu."},{"key":"benefits:benefits:item:2:media","name":"media"},{"key":"benefits:benefits:item:3","name":"item"},{"key":"benefits:benefits:item:3:title","name":"title","text":"Alam dan lanskap"},{"key":"benefits:benefits:item:3:description","name":"description","text":"Pemandangan, tumbuhan, dan detail kecil alam yang sering terlewat ketika kita terburu-buru."},{"key":"benefits:benefits:item:3:media","name":"media"},{"key":"benefits:benefits:item:4","name":"item"},{"key":"benefits:benefits:item:4:title","name":"title","text":"Cetak dan lisensi"},{"key":"benefits:benefits:item:4:description","name":"description","text":"Berkas siap cetak untuk kebutuhan pribadi maupun konten usaha, lengkap dengan lisensi penggunaan yang jelas."},{"key":"benefits:benefits:item:4:media","name":"media"},{"key":"section:about","component":"section","name":"about"},{"key":"section:about:1","component":"section","name":"Di balik lensa","text":"Dewi Lestari memulai dengan satu kamera pinjaman dan kebiasaan berjalan pagi. Kini Lensa Bebas menjadi ruang kerjanya: menerima sesi potret, menemani perjalanan, dan merawat arsip foto alam yang terus bertambah. Studio kami ada di Jl. Cempaka No. 21 dan selalu terbuka untuk ngobrol soal rencana fotomu."},{"key":"section:cta","component":"section","name":"cta"},{"key":"section:cta:1","component":"section","name":"Punya cerita yang ingin difoto?","text":"Ceritakan rencanamu lewat studio@lensabebas.com atau mampir ke studio di Jl. Cempaka No. 21. Kami biasanya membalas dalam satu sampai dua hari kerja."}],"fields":[{"title":"key","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":41,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}},{"query":{"sheetName":"gallery","limit":100,"apiKey":"CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"id":"senja-pantai","title":"Senja Pantai","category":"Alam","description":"Garis pantai saat matahari terbenam.","imageUrl":"https://picsum.photos/seed/senja/600/600","tags":"alam, senja"},{"id":"wajah-pasar","title":"Wajah Pasar","category":"Potret","description":"Potret pedagang di pasar pagi.","imageUrl":"https://picsum.photos/seed/pasar/600/600","tags":"potret, pasar"}],"fields":[{"title":"id","type":"text"},{"title":"title","type":"text"},{"title":"category","type":"text"},{"title":"description","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"tags","type":"text"}],"meta":{"totalItems":2,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:lensabebas-com:0.3.4:2026-12-19T04:52:26.225Z";
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"};
const CATALOGUE_PLAN = {"route":"galeri","node":"div#gallery","shape":"items","query":{"sheetName":"gallery","limit":100,"apiKey":"CMSMVMZf8u5LSQ7ER3B09y8mK3mdMHp-_xZC"}};
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });
const DETAIL_PLAN = {"route":"galeri","node":"div#gallery","page":"/galeri/:id","detail":"div#detail","shape":"data","key":"id","open":"actions"};

/** A page's hash route: its path without slashes ('/produk' to 'produk'); home falls back to its id. */
const pageRoute = (page) => (String(page.route || "").split("/").filter(Boolean).join("/") || page.id).toLowerCase();
// A template page ('/produk/:id') is cloned per record at runtime and never answers a route on
// its own, so it stays out of the page map; every other key is the router's normalised form.
const pages = Object.fromEntries(
  PRESET.pages.filter((page) => !pageRoute(page).includes(":")).map((page) => [pageRoute(page), page.content]),
);
// Menu links route through the hash router: the menu builder's default onNavigate reports
// every link as already handled by the host, so its click handler stops before navigating.
const wireMenu = (content) => {
  const menu = content && content["div#menu"];
  if (menu && menu.builder === "menu") menu.config = Object.assign({}, menu.config, { onNavigate: () => false });
};
PRESET.pages.forEach((page) => wireMenu(page.content));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by composite key (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "key": "menu:menu",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero",
    "path": [
      "div#hero"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero:1",
    "path": [
      "div#hero",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "stats",
    "path": [
      "section#stats"
    ],
    "kind": "node"
  },
  {
    "key": "stats:eyebrow",
    "path": [
      "section#stats",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats",
    "path": [
      "section#stats",
      "content",
      "div#stats"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:1",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:1:rating",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:1:description",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      0,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:2",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:2:rating",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:2:description",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      1,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:3",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:3:rating",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:3:description",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      2,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:4",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:4:rating",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item",
      "content",
      "strong.rating"
    ],
    "kind": "node"
  },
  {
    "key": "stats:stats:item:4:description",
    "path": [
      "section#stats",
      "content",
      "div#stats",
      "content",
      3,
      "article.item",
      "content",
      "span.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:eyebrow",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:1:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:2:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:3:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:title",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:description",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "key": "benefits:benefits:item:4:media",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      3,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "key": "section:about",
    "path": [
      "div#about"
    ],
    "kind": "node"
  },
  {
    "key": "section:about:1",
    "path": [
      "div#about",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "section:cta",
    "path": [
      "div#cta"
    ],
    "kind": "node"
  },
  {
    "key": "section:cta:1",
    "path": [
      "div#cta",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);
const catalogueReady = catalogueHydrate(pages, CATALOGUE_PLAN, httpService);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "menu",
      "section"
    ]
  },
  {
    "route": "galeri",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "galeri/:id",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  },
  {
    "route": "tentang",
    "requires": [
      "article",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

class SiteRouter extends HashRouter {
  parseUrlHash() {
    const [path, query] = window.location.hash.split("?");
    const theme = new URLSearchParams(query || "").get("theme")
      || this._normalizeTheme(localStorage.getItem("active_theme")) || this.currentThemeId || "default";
    const route = this._path(path);
    if (!route) return this.redirect(this.defaultRoute, theme);
    if (!pages[route]) return this._miss(route, theme);
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    return { route, theme, fragment: "" };
  }

  navigate(routeId, themeId, fragmentId = "") {
    const route = this._path(routeId);
    const theme = this._normalizeTheme(themeId) || this.currentThemeId || "default";
    if (!pages[route]) return this._miss(route, theme);
    const state = { route, theme, fragment: String(fragmentId || "").replace(/^#/, "") };
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    window.history.pushState(null, "", this._buildHash(state));
    this.onRouteChanged(state);
  }

  /** Hash path → route key; lower case, as AioApp normalises every route key. */
  _path(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (error) { /* keep the raw path */ }
    return decoded.split("/").filter(Boolean).join("/").toLowerCase();
  }

  /** Unknown route: a stale detail link lands on its list, a bare anchor scrolls the default page. */
  _miss(route, theme) {
    const base = route.split("/")[0];
    const target = route.includes("/") && pages[base] ? base : this.defaultRoute;
    return this.redirect(target, theme, route.includes("/") ? "" : route);
  }
}

/** The article builder reads fields the Sheet headers spell differently. */
function detailRecord(row, id) {
  return Object.assign({}, row, {
    slug: row.slug || id,
    thumbnail: row.thumbnail || row.imageUrl || "",
    largeCover: row.largeCover || row.imageUrl || "",
    body: row.body || row.description || "",
  });
}

function detailPages(pages, preset, plan) {
  if (!plan) return;
  const list = pages[plan.route];
  const node = list && list[plan.node];
  if (!node) return;
  const rows = Array.isArray(node.content) ? node.content : (node.content && (node.content.data || node.content.items)) || [];
  if (!Array.isArray(rows) || !rows.length) return;
  const template = (preset.pages || []).find((page) => page.route === plan.page);
  if (!template) return;
  if (plan.open === "actions") {
    const id = String(plan.node || "").split("#")[1];
    const styleId = "bridge-actions-" + id;
    if (id && !document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      // The grid paints its caption over the item, so the action row needs to sit above it.
      style.textContent = "#" + id + " .item .actions { position: relative; z-index: 2; }";
      document.head.appendChild(style);
    }
  }
  if (plan.open === "config") {
    node.config = Object.assign({}, node.config, {
      onOpen: (record) => {
        location.hash = "/" + plan.route + "/" + encodeURIComponent(String((record && record[plan.key]) || ""));
      },
    });
  }
  rows.forEach((row) => {
    const id = String((row && (row[plan.key] || row.id)) || "").trim();
    if (!id) return;
    // The article builder reads fields the Sheet headers spell differently, and the list row is
    // where it reads: the aliases go on the row the emitted app owns, never back to the Sheet.
    if (plan.shape === "data") {
      row.slug = row.slug || id;
      row.thumbnail = row.thumbnail || row.imageUrl || "";
    }
    const content = JSON.parse(JSON.stringify(template.content));
    const target = content[plan.detail];
    if (!target) return;
    if (plan.shape === "record") {
      target.content = Object.assign({}, row);
      target.config = Object.assign({}, target.config, { onBack: () => { location.hash = "/" + plan.route; } });
    } else {
      target.content = { data: [detailRecord(row, id)] };
      target.config = Object.assign({}, target.config, { initialView: "detail", initialSlug: id, recommendation: 0 });
    }
    wireMenu(content);
    pages[plan.route + "/" + id.toLowerCase()] = content;
    if (plan.open === "actions" && !row.actions) {
      const href = "/" + plan.route + "/" + encodeURIComponent(id);
      row.actions = [{
        label: "Detail",
        href,
        // The grid opens its lightbox from the item's own click; this stops the bubble so the
        // route change is the only thing that happens.
        onClick: (event) => { event.preventDefault(); event.stopPropagation(); location.hash = href; },
      }];
    }
  });
  // product-card-grid writes '/' + imageUrl, so a scheme would become '/https://…'. The list
  // rows get the scheme stripped ('//host/…' is already absolute); the detail copy keeps the URL.
  if (plan.open === "config" && Array.isArray(node.content)) {
    node.content = node.content.map((row) => Object.assign({}, row, {
      imageUrl: String((row && row.imageUrl) || "").replace(/^https?:/i, ""),
    }));
  }
}

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;
await catalogueReady;
detailPages(pages, PRESET, DETAIL_PLAN);

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0] ? pageRoute(PRESET.pages[0]) : undefined,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(SiteRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
