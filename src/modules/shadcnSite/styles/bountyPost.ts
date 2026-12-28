export const BOUNTY_POST_CSS = `
.ehx-bounty-post {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  width: 100%;
  max-width: 760px;
  margin: 12px auto;
  text-align: left;
  color: var(--ehx-foreground);
  font-size: 13px;
}

.ehx-bounty-post > :is(.ehx-bounty-wide, small, fieldset, div) {
  grid-column: 1 / -1;
}

.ehx-bounty-post > label {
  display: grid;
  gap: 5px;
  min-width: 0;
  font-weight: 500;
}

.ehx-bounty-post > label > :is(input, select, textarea) {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
}

.ehx-bounty-post textarea {
  resize: vertical;
  min-height: 100px;
  line-height: 1.5;
}

.ehx-bounty-post > small {
  margin-top: -7px;
  color: var(--ehx-muted-foreground);
  font-size: 12px;
}

.ehx-bounty-post fieldset,
.ehx-bounty-post > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  min-width: 0;
}

.ehx-bounty-post fieldset {
  margin: 0;
  padding: 8px 12px 12px;
  border: 1px solid var(--ehx-border);
  border-radius: var(--ehx-radius);
}

.ehx-bounty-post fieldset label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.ehx-bounty-post [role="alert"] {
  color: var(--ehx-status-bad);
}

.ehx-bounty-post > div > button {
  margin-inline-start: auto;
  background-color: var(--ehx-primary);
  color: var(--ehx-primary-foreground);
}

@media (max-width: 480px) {
  .ehx-bounty-post {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;
