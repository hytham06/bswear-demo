async function main() {
  const r = await fetch("http://localhost:3000/");
  console.log("GET / ->", r.status);
  const html = await r.text();
  const cssMatches = [
    ...html.matchAll(/href="(\/_next\/static\/css\/[^"]+)"/g),
  ].map((m) => m[1]);
  console.log("CSS links:", cssMatches);

  for (const href of cssMatches) {
    const cr = await fetch("http://localhost:3000" + href);
    const ct = await cr.text();
    console.log(
      "CSS",
      href,
      "->",
      cr.status,
      "bytes:",
      ct.length,
      "hasBgF7:",
      ct.toLowerCase().includes("#f7f7f5"),
      "has100dvh:",
      ct.includes("100dvh")
    );
  }

  for (const prefix of ["him", "her"]) {
    for (let i = 1; i <= 5; i++) {
      const ir = await fetch(`http://localhost:3000/looks/${prefix}-${i}.png`);
      console.log(
        `PNG ${prefix}-${i}.png ->`,
        ir.status,
        ir.headers.get("content-type"),
        ir.headers.get("content-length")
      );
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
