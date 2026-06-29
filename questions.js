const questions = [
  {
    id: 1,
    sentence: "The committee's decision to _____ the project deadline was met with considerable resistance from the development team.",
    translation: "委員会がプロジェクトの締め切りを<em>延期する</em>という決定は、開発チームからかなりの反発を受けた。",
    options: ["A) postpone", "B) postponing", "C) postponed", "D) postponement"],
    answer: "A",
    explanation: "不定詞 'to' の後には動詞の原形が続く。postpone（延期する）が正解。",
    category: "文法: 不定詞",
    difficulty: "900+"
  },
  {
    id: 2,
    sentence: "The annual report _____ distributed to all shareholders by the end of the fiscal quarter.",
    translation: "年次報告書は、会計四半期末までに全株主に<em>配布される予定だ</em>。",
    options: ["A) will have been", "B) will be", "C) has been", "D) was being"],
    answer: "B",
    explanation: "'by the end of' は将来の期限を示す表現。未来完了 'will have been' ではなく、シンプルな未来形 'will be' が文脈上適切。",
    category: "文法: 時制",
    difficulty: "900+"
  },
  {
    id: 3,
    sentence: "_____ the unexpected delays in shipping, the merchandise arrived in perfect condition.",
    translation: "輸送における予期せぬ遅延に<em>もかかわらず</em>、商品は完璧な状態で届いた。",
    options: ["A) Despite", "B) Although", "C) However", "D) Nevertheless"],
    answer: "A",
    explanation: "'Despite' は前置詞で名詞句を取る。'Although' は接続詞で節が続く必要がある。ここでは 'the unexpected delays' という名詞句が続くので 'Despite' が正解。",
    category: "文法: 前置詞vs接続詞",
    difficulty: "900+"
  },
  {
    id: 4,
    sentence: "The new regulations require that all employees _____ a background check before being hired.",
    translation: "新しい規制により、全従業員は採用前に身元調査を<em>受ける</em>ことが求められている。",
    options: ["A) undergo", "B) undergoes", "C) underwent", "D) will undergo"],
    answer: "A",
    explanation: "'require that' の後の節では仮定法現在（原形）を使う。主語が単数でも動詞は原形 'undergo'。",
    category: "文法: 仮定法現在",
    difficulty: "900+"
  },
  {
    id: 5,
    sentence: "The CEO emphasized that the company's expansion strategy was _____ on securing sufficient funding from investors.",
    translation: "CEOは、同社の拡大戦略が投資家から十分な資金を確保することに<em>左右される（条件付きである）</em>と強調した。",
    options: ["A) contingent", "B) reliant", "C) dependent", "D) conditional"],
    answer: "A",
    explanation: "'contingent on' は「〜次第で、〜を条件として」という意味の定型表現。900点レベルで重要なコロケーション。",
    category: "語彙: コロケーション",
    difficulty: "900+"
  },
  {
    id: 6,
    sentence: "Not until the audit was completed _____ the extent of the financial irregularities become apparent.",
    translation: "監査が完了して<em>初めて</em>、財務上の不正の全容が明らかになった。",
    options: ["A) did", "B) had", "C) was", "D) has"],
    answer: "A",
    explanation: "'Not until' が文頭に来ると倒置が起き、主節は疑問文の語順になる。過去の出来事なので 'did ... become' が正解。",
    category: "文法: 倒置",
    difficulty: "900+"
  },
  {
    id: 7,
    sentence: "The merger between the two corporations is expected to _____ significant synergies in their respective markets.",
    translation: "2社の合併は、それぞれの市場において大きな相乗効果を<em>もたらす</em>と期待されている。",
    options: ["A) yield", "B) produce", "C) generate", "D) create"],
    answer: "A",
    explanation: "ビジネス文脈で 'yield synergies'（相乗効果をもたらす）は定番コロケーション。TOEICの高難度問題頻出表現。",
    category: "語彙: ビジネス用語",
    difficulty: "900+"
  },
  {
    id: 8,
    sentence: "The product recall was handled _____, minimizing any potential damage to the company's brand reputation.",
    translation: "製品の回収は<em>迅速かつ手際よく</em>処理され、会社のブランド評判への潜在的なダメージを最小限に抑えた。",
    options: ["A) expeditiously", "B) extensively", "C) exclusively", "D) excessively"],
    answer: "A",
    explanation: "'expeditiously' は「迅速に、手際よく」。文脈上、ブランド損害を最小化したという肯定的な結果と合致する。",
    category: "語彙: 副詞",
    difficulty: "900+"
  },
  {
    id: 9,
    sentence: "The board of directors has _____ authority to approve expenditures exceeding one million dollars.",
    translation: "取締役会は100万ドルを超える支出を承認する<em>唯一の</em>権限を持っている。",
    options: ["A) sole", "B) single", "C) alone", "D) only"],
    answer: "A",
    explanation: "'sole authority' は「唯一の権限」という意味の固定表現。'sole' は名詞の前に置いて使う形容詞。",
    category: "語彙: 形容詞",
    difficulty: "900+"
  },
  {
    id: 10,
    sentence: "_____ being one of the most experienced engineers, Mr. Park was still required to complete the certification course.",
    translation: "最も経験豊富なエンジニアの一人で<em>あるにもかかわらず</em>、パーク氏は依然として資格取得コースを修了することが求められた。",
    options: ["A) Despite", "B) In spite", "C) Even though", "D) Notwithstanding"],
    answer: "A",
    explanation: "'Despite + 動名詞/名詞句' が正しい構造。'In spite' は 'In spite of' の形でのみ使用可能で 'of' が必要。",
    category: "文法: 前置詞",
    difficulty: "900+"
  },
  {
    id: 11,
    sentence: "The financial projections were _____ optimistic, failing to account for potential market downturns.",
    translation: "財務予測は<em>過度に</em>楽観的であり、市場の潜在的な下落を考慮していなかった。",
    options: ["A) overly", "B) largely", "C) broadly", "D) highly"],
    answer: "A",
    explanation: "'overly optimistic'（過度に楽観的）は否定的な評価を示す重要なコロケーション。'highly' は通常肯定的な文脈で使う。",
    category: "語彙: 副詞コロケーション",
    difficulty: "900+"
  },
  {
    id: 12,
    sentence: "The contract stipulates that either party may _____ the agreement with 30 days' written notice.",
    translation: "契約書には、いずれの当事者も30日前の書面による通知をもって契約を<em>解除</em>できると規定されている。",
    options: ["A) terminate", "B) conclude", "C) finalize", "D) dissolve"],
    answer: "A",
    explanation: "'terminate an agreement/contract' は契約を「解除する・終了する」意味の法律・ビジネス用語の定番表現。",
    category: "語彙: 法律・契約用語",
    difficulty: "900+"
  },
  {
    id: 13,
    sentence: "The workshop participants were encouraged to engage _____ in the Q&A session following the presentation.",
    translation: "ワークショップの参加者は、プレゼンテーション後の質疑応答セッションに<em>積極的に</em>参加するよう奨励された。",
    options: ["A) actively", "B) actively in", "C) active", "D) active in"],
    answer: "A",
    explanation: "'engage actively' は副詞 'actively' が動詞 'engage' を修飾する正しい構造。'engage in' という表現もあるが、ここでは副詞の位置が問われている。",
    category: "文法: 副詞の位置",
    difficulty: "900+"
  },
  {
    id: 14,
    sentence: "Had the marketing team conducted thorough market research, they _____ such costly mistakes.",
    translation: "マーケティングチームが徹底的な市場調査を実施していたなら、そのような高くつく失敗を<em>避けられていただろう</em>。",
    options: ["A) would have avoided", "B) would avoid", "C) had avoided", "D) will have avoided"],
    answer: "A",
    explanation: "仮定法過去完了: 'Had + S + PP, S + would have + PP' の形。過去の事実に反する仮定を表す。",
    category: "文法: 仮定法過去完了",
    difficulty: "900+"
  },
  {
    id: 15,
    sentence: "The company's philanthropic initiatives have _____ earned it a reputation as a socially responsible organization.",
    translation: "同社の慈善活動は、社会的責任を果たす組織としての評判を<em>正当に</em>獲得してきた。",
    options: ["A) justifiably", "B) presumably", "C) supposedly", "D) allegedly"],
    answer: "A",
    explanation: "'justifiably'（正当に、当然ながら）は肯定的な評価を支持する副詞。'allegedly' や 'supposedly' は疑念を示す。",
    category: "語彙: 副詞のニュアンス",
    difficulty: "900+"
  },
  {
    id: 16,
    sentence: "The revised policy was implemented _____ to address the concerns raised by the employees' union.",
    translation: "改訂された方針は、従業員組合が提起した懸念に対処するため<em>特別に</em>実施された。",
    options: ["A) specifically", "B) especial", "C) specially", "D) special"],
    answer: "A",
    explanation: "'specifically'（特に、具体的に）は副詞で動詞を修飾。'specially' も可能だが、'specifically' の方が「ある特定の目的のために」というニュアンスで適切。",
    category: "語彙: 紛らわしい副詞",
    difficulty: "900+"
  },
  {
    id: 17,
    sentence: "The shareholders' meeting was _____ to a later date due to unforeseen circumstances.",
    translation: "株主総会は予期せぬ事情により、後日に<em>延会</em>された。",
    options: ["A) adjourned", "B) delayed", "C) postponed", "D) deferred"],
    answer: "A",
    explanation: "'adjourn a meeting' は会議を「延会する、散会する」という公式用語。会議・会合の文脈で最も適切な語。",
    category: "語彙: ビジネス会議用語",
    difficulty: "900+"
  },
  {
    id: 18,
    sentence: "The new software system will be rolled out _____ all regional offices over the next six months.",
    translation: "新しいソフトウェアシステムは、今後6ヶ月間で全地域オフィス<em>全体に</em>展開される予定だ。",
    options: ["A) across", "B) through", "C) throughout", "D) among"],
    answer: "A",
    explanation: "'roll out across' は全体に広く展開するという意味の慣用句。'roll out throughout' も可能だが 'across all offices' が自然なコロケーション。",
    category: "語彙: 前置詞コロケーション",
    difficulty: "900+"
  },
  {
    id: 19,
    sentence: "The sales figures for the third quarter _____ to exceed initial projections by a considerable margin.",
    translation: "第3四半期の売上高は、当初の予測を大幅に上回ると<em>見込まれている</em>。",
    options: ["A) are expected", "B) expect", "C) expecting", "D) were expecting"],
    answer: "A",
    explanation: "'figures are expected to do' は受動態の正しい使い方。主語は 'figures'（無生物）なので能動態 'expect' は不適切。",
    category: "文法: 受動態",
    difficulty: "900+"
  },
  {
    id: 20,
    sentence: "Management has made it clear that _____ employee will be exempt from the new performance evaluation process.",
    translation: "経営陣は、新しい業績評価プロセスから免除される従業員は<em>一人も</em>いないことを明確にした。",
    options: ["A) no", "B) none", "C) neither", "D) not any"],
    answer: "A",
    explanation: "'no + 単数名詞' は 'not a single' の意味。'none' は代名詞で名詞の前には使えない。'neither' は2者の場合のみ使用。",
    category: "文法: 限定詞",
    difficulty: "900+"
  },
  {
    id: 21,
    sentence: "The consultant's recommendations, _____ were presented in a detailed report, were largely ignored by the board.",
    translation: "詳細な報告書にまとめられたコンサルタントの提言は、取締役会にほぼ無視された。",
    options: ["A) which", "B) that", "C) what", "D) whose"],
    answer: "A",
    explanation: "先行詞 'recommendations' にカンマが付いた非制限用法の関係詞節では 'which' を使う。'that' は非制限用法では使えない。",
    category: "文法: 関係代名詞",
    difficulty: "900+"
  },
  {
    id: 22,
    sentence: "The CEO was _____ to comment on the ongoing merger negotiations during the press conference.",
    translation: "CEOは記者会見で、進行中の合併交渉についてコメントすることに<em>気乗りしなかった（渋った）</em>。",
    options: ["A) reluctant", "B) hesitant", "C) unwilling", "D) loath"],
    answer: "A",
    explanation: "'reluctant to do' は「〜することを渋る」。文脈上プレス会議でコメントを避ける場面に最適。全選択肢が近い意味だが 'reluctant' が最もビジネス文書で一般的。",
    category: "語彙: 形容詞のニュアンス",
    difficulty: "900+"
  },
  {
    id: 23,
    sentence: "_____ the project had been completed ahead of schedule, additional resources were allocated to the next phase.",
    translation: "プロジェクトが予定より早く完了した<em>という事実を踏まえ</em>、次のフェーズに追加リソースが割り当てられた。",
    options: ["A) Given that", "B) Provided", "C) On condition that", "D) Unless"],
    answer: "A",
    explanation: "'Given that' は「〜という事実を踏まえると」という意味の接続詞句。肯定的な前提条件を述べる文脈に適切。",
    category: "文法: 接続詞句",
    difficulty: "900+"
  },
  {
    id: 24,
    sentence: "The company's _____ to environmental sustainability has been reflected in its recent capital investment decisions.",
    translation: "環境の持続可能性への同社の<em>取り組み（コミットメント）</em>は、最近の設備投資の決定に反映されている。",
    options: ["A) commitment", "B) dedication", "C) devotion", "D) allegiance"],
    answer: "A",
    explanation: "'commitment to + 名詞' は企業の公約・姿勢を示す最も一般的なビジネス表現。'allegiance' は忠誠心で人に使うのが通常。",
    category: "語彙: 名詞のコロケーション",
    difficulty: "900+"
  },
  {
    id: 25,
    sentence: "The terms of the licensing agreement are _____ to change without prior notification from the licensor.",
    translation: "ライセンス契約の条件は、ライセンサーからの事前通知なしに<em>変更される可能性がある</em>。",
    options: ["A) subject", "B) prone", "C) liable", "D) susceptible"],
    answer: "A",
    explanation: "'subject to change' は「変更される可能性がある」という意味の固定表現。契約・法律文書で頻出。他の選択肢は 'subject to' のような定型句を形成しない。",
    category: "語彙: 固定表現",
    difficulty: "900+"
  },
  {
    id: 26,
    sentence: "The conference organizers were _____ in their efforts to ensure that all participants had a productive experience.",
    translation: "学会の主催者は、全参加者が有益な経験を得られるよう確保する取り組みにおいて<em>精励（たゆまず勤勉）</em>だった。",
    options: ["A) diligent", "B) assiduous", "C) tireless", "D) zealous"],
    answer: "B",
    explanation: "'assiduous' は「勤勉な、精励な」という意味で、900+レベルの高度な語彙。'diligent' より強意で継続的な努力を含意する。",
    category: "語彙: 高難度形容詞",
    difficulty: "900+"
  },
  {
    id: 27,
    sentence: "The marketing strategy should be _____ to the specific needs of each target demographic.",
    translation: "マーケティング戦略は、各ターゲット層の具体的なニーズに<em>合わせて調整される</em>べきだ。",
    options: ["A) tailored", "B) adjusted", "C) adapted", "D) customized"],
    answer: "A",
    explanation: "'tailored to' は「〜に合わせてカスタマイズされた」という意味で、マーケティング文脈で最も自然なコロケーション。",
    category: "語彙: 動詞コロケーション",
    difficulty: "900+"
  },
  {
    id: 28,
    sentence: "The company's financial stability was _____ by its strong cash reserves and diversified revenue streams.",
    translation: "同社の財務的安定性は、潤沢な現金準備と多様化した収益源によって<em>しっかりと支えられて</em>いた。",
    options: ["A) underpinned", "B) supported", "C) reinforced", "D) bolstered"],
    answer: "A",
    explanation: "'underpinned by' は「〜によって支えられている」という意味の高度な表現。金融・ビジネス文書で頻出の語彙。",
    category: "語彙: 高難度動詞",
    difficulty: "900+"
  },
  {
    id: 29,
    sentence: "The proposal was _____ rejected by the board due to insufficient financial projections.",
    translation: "その提案は、財務予測が不十分であるとして取締役会に<em>即座に（問答無用で）</em>却下された。",
    options: ["A) summarily", "B) suddenly", "C) abruptly", "D) promptly"],
    answer: "A",
    explanation: "'summarily rejected' は「即座に、問答無用で却下された」という意味。法律・フォーマルな文書での定番表現。",
    category: "語彙: 副詞のフォーマル表現",
    difficulty: "900+"
  },
  {
    id: 30,
    sentence: "The merger, _____ was announced last week, is expected to create a combined entity worth over $5 billion.",
    translation: "先週発表された合併は、50億ドル超の価値を持つ統合体を創設することが期待されている。",
    options: ["A) which", "B) that", "C) what", "D) it"],
    answer: "A",
    explanation: "カンマを挟んだ非制限用法の関係詞節では 'which' が正解。'that' は非制限用法には使えない。",
    category: "文法: 非制限用法の関係代名詞",
    difficulty: "900+"
  }
];

module.exports = questions;
