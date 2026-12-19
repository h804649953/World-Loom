/* Deterministic local style diagnostics for user-provided reference excerpts.
   This is a writing-guidance aid, never world canon. No model calls happen here. */

const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v))

export function analyzeStyleText(raw) {
  const text = str(raw).replace(/\r\n/g, '\n').trim()
  const paragraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean)
  const sentences = text.split(/[。！？!?…]+|\n+/).map((s) => s.replace(/[「」『』“”"'《》]/g, '').trim()).filter(Boolean)
  const sentenceLens = sentences.map((s) => s.replace(/\s+/g, '').length).filter((n) => n > 0)
  const avgSentenceLength = sentenceLens.length ? round(sentenceLens.reduce((a, b) => a + b, 0) / sentenceLens.length) : 0
  const variance = sentenceLens.length ? sentenceLens.reduce((a, n) => a + (n - avgSentenceLength) ** 2, 0) / sentenceLens.length : 0
  const shortRatio = sentenceLens.length ? round(sentenceLens.filter((n) => n <= 12).length / sentenceLens.length) : 0
  const longRatio = sentenceLens.length ? round(sentenceLens.filter((n) => n >= 30).length / sentenceLens.length) : 0
  const dialogueParagraphs = paragraphs.filter((p) => /[「『“"]/.test(p)).length
  const dialogueRatio = paragraphs.length ? round(dialogueParagraphs / paragraphs.length) : 0
  const avgParagraphLength = paragraphs.length ? round(paragraphs.reduce((a, p) => a + p.replace(/\s+/g, '').length, 0) / paragraphs.length) : 0
  const chineseChars = (text.match(/[\u4e00-\u9fff]/g) || []).length
  const uniqueChars = new Set(text.match(/[\u4e00-\u9fff]/g) || []).size
  const charDiversity = chineseChars ? round(uniqueChars / chineseChars) : 0
  const punctuation = {
    commaPer100: chineseChars ? round(((text.match(/[，,]/g) || []).length / chineseChars) * 100) : 0,
    dashPer100: chineseChars ? round(((text.match(/[—–\-]/g) || []).length / chineseChars) * 100) : 0,
    ellipsis: (text.match(/…|\.\.\./g) || []).length,
    exclamation: (text.match(/[！!]/g) || []).length,
    question: (text.match(/[？?]/g) || []).length,
  }
  const openers = new Map()
  for (const s of sentences.slice(0, 120)) {
    const key = s.replace(/[，,、\s]/g, '').slice(0, 2)
    if (key.length === 2) openers.set(key, (openers.get(key) || 0) + 1)
  }
  const topOpeners = [...openers.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([key, count]) => ({ key, count }))
  const excerpt = sentences.slice(0, 2).join('。') + (sentences.length ? '。' : '')
  const traits = []
  if (avgSentenceLength) traits.push(`平均句长 ${avgSentenceLength} 字`)
  if (shortRatio >= 0.45) traits.push('短句驱动、节奏偏快')
  else if (longRatio >= 0.35) traits.push('长句铺陈、叙述绵密')
  else traits.push('长短句混合')
  if (dialogueRatio >= 0.4) traits.push('对白密度高')
  else if (dialogueRatio <= 0.1) traits.push('以叙述为主、对白稀少')
  else traits.push('叙述与对白交替')
  if (avgParagraphLength && avgParagraphLength <= 45) traits.push('段落偏短')
  else if (avgParagraphLength >= 110) traits.push('段落偏长')
  if (punctuation.ellipsis >= 2) traits.push('常用省略号收束情绪')
  if (punctuation.dashPer100 >= 1.2) traits.push('常用破折号插叙')
  if (punctuation.question >= 2) traits.push('以问句推动')
  const fingerprint = {
    charCount: chineseChars || text.replace(/\s+/g, '').length, sentenceCount: sentenceLens.length, paragraphCount: paragraphs.length,
    avgSentenceLength, sentenceLengthStdDev: round(Math.sqrt(variance)), shortRatio, longRatio,
    avgParagraphLength, dialogueRatio, charDiversity, punctuation, topOpeners,
  }
  const summary = traits.length ? `${traits.join('；')}。常用句首：${topOpeners.length ? topOpeners.map((o) => `「${o.key}」×${o.count}`).join('、') : '没有显著重复'}。` : '样本太短，暂时提取不出稳定文风。'
  return {
    fingerprint, summary, excerpt: excerpt.slice(0, 180),
    guide: [
      `【文风参考（写法指导，不是正典；不得照抄原句与专名）】`,
      `- 统计指纹：${summary}`,
      `- 可执行的写法：${traits.slice(0, 4).join('；')}。参考它的叙述距离、句子运动与对话节奏，但不要复用名字、标志性短语、场景顺序或情节组合。`,
      excerpt ? `- 原文样例（只用来观察写法，不要照抄）：${excerpt.slice(0, 160)}` : '',
    ].filter(Boolean).join('\n'),
  }
}

function round(n) { return Math.round(Number(n) * 100) / 100 }
