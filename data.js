/* ==========================================================================
   39rage - Official Database (About, Works, Request)
   ========================================================================== */

const ABOUT_DATA = {
  intro: `2020年4月に「Sacra」名義で歌ってみたの活動を、同年11月には「Qurage」名義でBGM制作を開始。<br>2024年4月より「さくらげ」としてこれまでの活動で培った経験を活かして様々なことに挑戦中！`,
  profile: [
    { label: "誕生日", value: "9月16日" },
    { label: "出身地", value: "関西" },
    { label: "趣味", value: "ヲタ活(Vtuber・アニメ・アイドルetc...)" },
    { label: "特技", value: "書道(師範になりました)" }
  ],
  licenses: [
    { date: "2018年03月", name: "3級音響技術者資格" },
    { date: "2020年09月", name: "普通自動車免許（マニュアル）" },
    { date: "2021年01月", name: "Microsoft Office Specialist Excel 365&2019" },
    { date: "2021年01月", name: "Microsoft Office Specialist PowerPoint 365&2019" },
    { date: "2021年01月", name: "Microsoft Office Specialist Word 365&2019" },
    { date: "2021年07月", name: "映像音響処理技術者資格" },
    { date: "2025年02月", name: "コミュニケーション検定 上級" }
  ]
};

const WORKS_DATA = [
  {
    sectionTitle: "🪼歌ってみた関連作品",
    note: "Sacra名義で関わった曲",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLt5fo9FdFFEAzpKGaW4Fha1Vg0tLVTMfj"
  }
  // 今後作品が増えたら、同じ形でここに追加するだけ！
];

const REQUEST_DATA = {
  intro: `低クオリティですが色々なことをやってて誰かの力になれたらと静かに依頼受付中です。<br>できるのは以下のことです。`,
  contactNote: "ご相談・ご依頼はぜひX（旧Twitter）まで",
  contactUrl: "https://x.com/39rage",
  toc: [
    { targetId: "req-mix-video", label: "🪼 MIX・簡単な動画編集" },
    { targetId: "req-music", label: "🪼 伴奏制作" },
    { targetId: "req-bgm", label: "🪼 ループ音源(BGM)作成" },
    { targetId: "req-design", label: "🪼 画像加工・ロゴ作成" },
    { targetId: "req-hp", label: "🪼 ホームページ作成" }
  ],
  services: [
    {
      id: "req-mix-video",
      title: "🪼 MIX・動画編集",
      desc: `過去に歌ってみたの活動をしていたときの動画を参考にしてもらえたら。<br>あれくらいしかできません…`,
      video: {
        category: "MIX & VIDEO EDIT",
        youtubeId: "xU6sjM8lgjk",
        title: "【歌ってみた】ハレンチ【Sacra】",
        note: "→歌唱・MIX・動画編集を全部自分でやってます。"
      }
    },
    {
      id: "req-music",
      title: "🪼 伴奏制作",
      desc: `完全なカラオケ音源というよりは和音だけ音源を作る練習してます。<br>本当に音源なくて困った際にはぜひ。`,
      video: {
        category: "ACCOMPANIMENT",
        youtubeId: "mj2s4P-2QpE",
        title: "行くあてのない僕たち / 乃木坂46",
        note: "伴奏制作の参考音源です。"
      }
    },
    {
      id: "req-bgm",
      title: "🪼 BGM作成",
      desc: `別名義でBGM作ってるので今公開してる分をご紹介することも可能ですし、時間はかかりますがお作りすることも可能です。<br>もし可能であれば別名義の方に直接ご連絡いただければたいへん助かります。`,
      buttons: [
        { label: "Qurage Music (BOOTH)", url: "https://casbgcasbg.booth.pm/" }
      ]
    },
    {
      id: "req-design",
      title: "🪼 デザイン",
      desc: `画像加工・トレース<br>アイコンやヘッダー等のデザインに関しても相談のれます。<br>また、トレースも大好きでたまにやってるので良ければ参考までに。`,
      video: {
        category: "DESIGN & TRACE",
        youtubeId: "FRVNqj94sp8",
        title: "【一人二役で歌ってみた】eternal eternity【Sacra】",
        note: "トレース・デザイン制作の参考動画です。"
      }
    },
    {
      id: "req-hp",
      title: "🪼 ホームページ",
      desc: `これまでに以下の環境でHPを作成した経験があります。<br>得意というか好きなのはAmeba Ownd・Tumblr・Notionあたりかな？<br>ちなみにこのサイトはGitHub PagesでAIの力借りつつ作りました。<br>また、HPではなくプロフィールやリンクをまとめるサイトもいくつか知ってるので相談のれます。`,
      hpList: [
        "Ameba Ownd", "Canva", "carrd", "GitHub Pages",
        "Googleサイト", "Jimdo", "Notion", "STUDIO",
        "Tumblr", "Weebly", "Wix", "WordPress"
      ],
      subInfo: "（参考）Qurage Musicの公式サイトと歌ってみた活動時にcarrdで作ったサイト",
      buttons: [
        { label: "Qurage Music 公式サイト", url: "./Qurage_Music/index.html" },
        { label: "Sacra's Carrd", url: "https://3939-sacra.carrd.co/" }
      ]
    }
  ]
};