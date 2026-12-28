export const UPLOADS_CSS = `
/* My Uploads (upld.exhentai.org/upld/manage: #lb, #m, table.mt) */
#lb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 1220px;
  margin: 14px auto;
  padding: 0 16px;
  box-sizing: border-box;
}

#lb > div {
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 0;
}

#lb a {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 14px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-card);
  color: var(--ehx-foreground);
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 140ms ease, border-color 140ms ease;
}

#lb a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
  text-decoration: none;
}

#lb a[style*="bold"] {
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
  border-color: var(--ehx-primary);
}

#m {
  max-width: 1220px;
  margin: 14px auto;
  padding: 16px 18px;
  background-color: var(--ehx-card);
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  color: var(--ehx-foreground);
  box-sizing: border-box;
}

#m .h {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

#m .h .l {
  float: none;
  font-size: 15px;
  font-weight: 600;
  color: var(--ehx-foreground);
}

#m .h .r {
  float: none;
}

#m .h .c {
  display: none;
}

#m .h .r a {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 11px;
  border-radius: var(--ehx-radius);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
}

#m .h .r a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#m table.mt {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
  overflow: hidden;
  margin: 0 0 14px;
  background-color: var(--ehx-background);
}

#m table.mt th {
  white-space: nowrap;
  background-color: var(--ehx-secondary);
  color: var(--ehx-muted-foreground);
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 9px 10px;
  border-bottom: 1px solid var(--ehx-border);
  text-align: left;
}

#m table.mt td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--ehx-border);
  color: var(--ehx-foreground);
  font-size: 12px;
  vertical-align: middle;
}

#m table.mt tr:last-child td {
  border-bottom: none;
}

#m table.mt tr:nth-child(even) td {
  background-color: color-mix(in srgb, var(--ehx-secondary) 28%, transparent);
}

#m table.mt tr:hover td {
  background-color: var(--ehx-accent);
}

#m table.mt td a[href*="/g/"],
#m table.mt td a[href*="managegallery"] {
  font-weight: 500;
}

#m table.mt td:nth-child(5) {
  white-space: nowrap;
}

#m table.mt td:nth-child(5) a {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  margin-right: 4px;
  border-radius: calc(var(--ehx-radius) - 2px);
  border: 1px solid var(--ehx-border);
  background-color: var(--ehx-secondary);
  color: var(--ehx-foreground);
  font-size: 11px;
  font-weight: 500;
  text-decoration: none;
}

#m table.mt td:nth-child(5) a:hover {
  background-color: var(--ehx-accent);
  border-color: var(--ehx-ring);
}

#m table.mt td:nth-child(5) a[href*="act=delete"]:hover {
  border-color: color-mix(in srgb, var(--ehx-danger) 55%, var(--ehx-border));
  background-color: color-mix(in srgb, var(--ehx-danger) 16%, transparent);
  color: var(--ehx-danger);
}

#m form > table:not(.mt),
#m .s > table:not(.mt) {
  margin-left: auto;
  border-collapse: separate;
  border-spacing: 8px 6px;
}

#m form > table:not(.mt) td,
#m .s > table:not(.mt) td {
  color: var(--ehx-muted-foreground);
  font-size: 12px;
  vertical-align: middle;
}

:root[data-ehx-fw="1"] #gdt,
:root[data-ehx-fw="1"] div.ido {
  margin-left: 16px;
  margin-right: 16px;
}

`;
