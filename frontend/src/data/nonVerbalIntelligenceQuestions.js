const questionRows = [
  `▲  ●  ▲  ●  ▲  ?|▲|●|■|◆|0`,
  `□  △  □  △  □  ?|○|△|□|◆|1`,
  `↑  →  ↓  ←  ?|→|↑|↓|←|1`,
  `★  ☆  ★  ☆  ★  ?|☆|★|●|■|0`,
  `○  ○  ●  ○  ○  ●  ?|●|△|○|□|2`,
  `◆  ◇  ◆  ◇  ?|◇|◆|□|○|1`,
  `▲  ▲  ■  ▲  ▲  ■  ?|■|●|▲|◆|2`,
  `←  ←  ↑  ←  ←  ↑  ?|↑|→|↓|←|3`,
  `○  □  △  ○  □  △  ?|△|○|□|◆|1`,
  `●  ◐  ○  ◐  ●  ?|●|○|◐|□|2`,
  `▼  ▲  ▼  ▲  ▼  ?|▼|▲|■|●|1`,
  `◇  ◇  ◆  ◇  ◇  ◆  ?|◆|◇|○|□|1`,
  `○  △  △  ○  △  △  ?|△|□|○|●|2`,
  `↗  ↘  ↗  ↘  ?|↖|↗|↙|↘|1`,
  `■  □  □  ■  □  □  ?|□|●|■|△|2`,
  `Find the different figure.|△|△|□|△|2`,
  `Find the different direction.|↑|↑|↓|↑|2`,
  `Find the different figure.|○|○|●|○|2`,
  `Find the different figure.|◇|◆|◇|◇|1`,
  `Find the different figure.|☆|☆|★|☆|2`,
  `Find the different figure.|□|□|○|□|2`,
  `Find the different direction.|↗|↗|↙|↗|2`,
  `Which figure is circular?|▲|■|●|◆|2`,
  `Find the different figure.|⬡|⬡|○|⬡|2`,
  `Find the different figure.|→|↓|←|○|3`,
  `▲ : ▼ :: ◀ : ?|▶|▲|▼|◀|0`,
  `○ : ● :: □ : ?|□|■|△|◇|1`,
  `↑ : ↓ :: → : ?|↑|→|←|↓|2`,
  `△ : ▲ :: ◇ : ?|◆|◇|○|□|0`,
  `☆ : ★ :: □ : ?|□|■|○|△|1`,
  `◀ : ▶ :: ▲ : ?|▼|◀|▶|▲|0`,
  `●● : ● :: ■■ : ?|■|□|●|◆|0`,
  `↑ : → :: ↓ : ?|↑|←|→|↓|1`,
  `■ : □ :: ● : ?|●|○|■|◐|1`,
  `◁ : ▷ :: △ : ?|▽|◁|▷|△|0`,
  `Find the missing figure: ▲, ● / ●, ?|▲|●|■|◆|0`,
  `Find the missing figure: ○, □ / △, ?|○|□|△|◆|0`,
  `Find the missing direction: ↑, ↓ / →, ?|←|↑|↓|→|0`,
  `Find the missing figure: ★, ☆ / ☆, ?|★|☆|○|□|0`,
  `Find the missing direction: ◀, ▶ / ▲, ?|▼|▲|◀|▶|0`,
  `↑  ↗  →  ↘  ↓  ?|↙|↖|←|↑|0`,
  `◀  ▲  ▶  ▼  ?|◀|▲|▶|▼|0`,
  `→  ↓  ←  ↑  ?|→|↓|←|↑|0`,
  `↗  ↘  ↙  ↖  ?|↗|↘|↙|↖|0`,
  `↓  ↙  ←  ↖  ↑  ?|↗|↘|→|↓|0`,
  `How many triangles are shown? △  △  △  △|△△|△△△|△△△△|△△△△△|2`,
  `Which option contains exactly 3 circles?|○ ○|○ ○ ○|○ ○ ○ ○|○|1`,
  `Which figure has 4 sides?|△|○|□|☆|2`,
  `Which option shows two identical figures?|▲ ●|■ ■|○ △|◆ ◇|1`,
  `○  ○○  ○○○  ?|○|○○|○○○○|○○○|2`,
];

const questions = questionRows.map((row, index) => {
  const [question, ...values] = row.split("|");
  const correctAnswer = Number(values.pop());

  if (
    values.length !== 4
    || !Number.isInteger(correctAnswer)
    || correctAnswer < 0
    || correctAnswer > 3
  ) {
    throw new Error(`Invalid non-verbal intelligence question at row ${index + 1}`);
  }

  return {
    number: index + 1,
    question,
    options: values,
    correctAnswer,
  };
});

export default questions;
