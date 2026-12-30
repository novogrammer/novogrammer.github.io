import App from './App';
import './scss/style.scss'

interface ResourceItem {
  text: string;
  url: string;
}

interface ResourceCategory {
  name: string;
  items: ResourceItem[];
}

interface ExhibitionLink {
  label: string;
  url: string;
}

interface ExhibitionWork {
  title: string;
  year: string;
  description: string;
  context?: string;
  links: ExhibitionLink[];
}

const exhibitionWorkList: ExhibitionWork[] = [
  {
    title: "Goldberg多面体セルシミュレーション",
    year: "2026",
    description: "小さな惑星の水と植生の移り変わりを眺める、セルシミュレーションの習作。Goldberg多面体上で水の流れや蒸発、雲と雨、植生の成長を組み合わせています。地形を塗り替えながら、環境が変化していく様子を観察できます。",
    links: [
      { label: "Live site", url: "https://novogrammer.github.io/goldberg-cell-sim-study/" },
      { label: "Source", url: "https://github.com/novogrammer/goldberg-cell-sim-study" },
    ],
  },
  {
    title: "Fur Study",
    year: "2026",
    description: "Three.jsのTSLを使い、動くしっぽに追従するファー表現を試した習作。ボーンの動きや風による毛の揺れに、毛束や縮れ、光沢と影を組み合わせました。毛の長さや材質、モデルの大きさを変えながら、見た目と動きの関係を比較できます。",
    links: [
      { label: "Live site", url: "https://novogrammer.github.io/skinned-mesh-fur-study/" },
      { label: "Source", url: "https://github.com/novogrammer/skinned-mesh-fur-study" },
    ],
  },
  {
    title: "3Dレーンレースの習作",
    year: "2026",
    description: "チューブ状のコースで障害物を避け、加速ゲートを通りながらタイムを競う3Dゲームの習作。左右のシンプルな操作で楽しめるよう、レーン移動やカメラ、速度感を調整しました。BGM・SEも自作しています。",
    links: [
      { label: "Live site", url: "https://novogrammer.github.io/lane-racer-3d-study/" },
      { label: "Source", url: "https://github.com/novogrammer/lane-racer-3d-study" },
    ],
  },
  {
    title: "スライディングパズルの習作",
    year: "2026",
    description: "猫の美術館を舞台に、色のグラデーションをそろえるパズルの習作。タップとスワイプに対応し、3×3・4×4の盤面で遊べます。BGM・SEも自作し、クリアすると小節の区切りで曲がエンディングへつながります。",
    links: [
      { label: "Live site", url: "https://novogrammer.github.io/sliding-puzzle-study/" },
      { label: "Source", url: "https://github.com/novogrammer/sliding-puzzle-study" },
    ],
  },
  {
    title: "モグラ叩きの習作",
    year: "2026",
    description: "自作BGMのリズムに合わせてモグラが顔を出す、スマートフォン向けゲームの習作。出現場所はプレイごとに変わり、後半ほど出現のリズムが細かくなります。叩いたときの表情や動きに、自作のSEを組み合わせました。",
    links: [
      { label: "Live site", url: "https://novogrammer.github.io/whack-a-mole-study/" },
      { label: "Source", url: "https://github.com/novogrammer/whack-a-mole-study" },
    ],
  },
  {
    title: "Deterministic replay",
    year: "2026",
    description: "物理エンジンの再現性を利用し、ばらばらのパーツが集まると一枚の画像が現れる、不思議な表現を試した作品。好きな画像に差し替えて、同じ動きから自分だけの動画をMP4で書き出せます。",
    links: [
      {
        label: "Live site",
        url: "https://novogrammer.github.io/deterministic-replay/",
      },
      {
        label: "Source",
        url: "https://github.com/novogrammer/deterministic-replay",
      },
    ],
  },
  {
    title: "顔万華鏡 three.js版",
    year: "2026",
    description: "カメラに映った顔の位置に追従し、顔を中心に光る紙吹雪が万華鏡模様を作るthree.js製の作品。対応環境ではHDR表示にもなります。",
    links: [
      {
        label: "Live site",
        url: "https://novogrammer.github.io/kaleidoscope-three/",
      },
      {
        label: "Source",
        url: "https://github.com/novogrammer/kaleidoscope-three",
      },
    ],
  },
  {
    title: "顔砂（かおすな）",
    year: "2026",
    description: "Webカメラで取得した映像を砂粒のシミュレーションに変換し、崩壊と再構成を繰り返す様子を可視化するインタラクティブ作品。 砂粒はセルオートマトンとして定義され、粒子の流動をthree.jsのTSL機能で実装したWebGPUベースのGPGPU処理によりリアルタイムで描画する。",
    context: "Shown at HOMEWORKS 2025 10th Anniversary",
    links: [
      {
        label: "Live site",
        url: "https://novogrammer.github.io/face-sandify/",
      },
      {
        label: "Source",
        url: "https://github.com/novogrammer/face-sandify",
      },
      {
        label: "Exhibition",
        url: "https://peatix.com/event/4680492",
      },
    ],
  },
  {
    title: "風船割りゲーム",
    year: "2023",
    description: "3Dミニゲームを僕も作ってみることにしました。",
    context: "Shown at SNACKS Vol.5",
    links: [
      {
        label: "Live site",
        url: "https://novogrammer.github.io/balloon-popping-game/",
      },
      {
        label: "Source",
        url: "https://github.com/novogrammer/balloon-popping-game",
      },
      {
        label: "Exhibition",
        url: "https://peatix.com/event/3611386",
      },
    ],
  },
  {
    title: "Rust と WebAssembly の習作",
    year: "2022",
    description: "Rust の学習のために負荷の高めな処理を Rust でプログラミングし、WebAssembly 用に書き出し、three.js で描画するプログラムを作りました。",
    context: "Shown at SNACKS Vol.4",
    links: [
      {
        label: "Live site",
        url: "https://novogrammer.github.io/rust-voxel-polygon-study/",
      },
      {
        label: "Source",
        url: "https://github.com/novogrammer/rust-voxel-polygon-study",
      },
      {
        label: "Exhibition",
        url: "https://peatix.com/event/3293270",
      },
    ],
  },
];

const resourceCategoryList: ResourceCategory[] = [
  {
    name: "SNS",
    items: [
      {
        url: "https://x.com/novogrammer",
        text: "𝕏",
      },
      {
        url: "https://bsky.app/profile/novogrammer.bsky.social",
        text: "Bluesky",
      },
      {
        url: "https://www.threads.net/@novogrammer",
        text: "Threads",
      },
      {
        url: "https://www.facebook.com/novogrammer",
        text: "Facebook",
      },
      {
        url: "https://www.instagram.com/novogrammer/",
        text: "Instagram",
      },
    ],
  },
  {
    name: "Dev",
    items: [
      {
        url: "https://github.com/novogrammer",
        text: "github",
      },
      {
        url: "https://www.shadertoy.com/user/novogrammer",
        text: "shadertoy",
      },
      {
        url: "https://codepen.io/novogrammer",
        text: "codepen.io",
      },
    ],
  },
  {
    name: "Community",
    items: [
      {
        url:"https://www.facebook.com/groups/196438880943262",
        text:"アンテナ大阪のFacebook",
      },
      {
        url: "https://scrapbox.io/antenna-osaka/",
        text: "アンテナ大阪のscrapbox",
      },
    ],
  },
];


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div class="l-main">
  <section class="p-section-hero">
    <h1 class="p-section-hero__title">novogrammer is here.</h1>
  </section>
  <section class="p-section-about">
    <h2 class="p-section-about__title">novogrammer is a programmer.</h2>
  </section>
  <section class="p-section-rapier">
  </section>
  <section class="p-section-exhibitions">
    <div class="p-section-exhibitions__content">
      <h2 class="p-section-exhibitions__title">Personal Works</h2>
      <p class="p-section-exhibitions__lead">これまでに制作した作品のうち、Webで見ることができるものを掲載しています。</p>
      <ul class="p-section-exhibitions__list">
        ${exhibitionWorkList.map((work)=>{
          return `
            <li class="p-section-exhibitions__item">
              <article class="p-section-exhibitions__card">
                <p class="p-section-exhibitions__meta">${work.year}</p>
                <h3 class="p-section-exhibitions__work-title">${work.title}</h3>
                <p class="p-section-exhibitions__description">${work.description}</p>
                ${work.context ? `<p class="p-section-exhibitions__context">${work.context}</p>` : ""}
                <ul class="p-section-exhibitions__links">
                  ${work.links.map((link)=>{
                    return `<li class="p-section-exhibitions__link-item"><a href="${link.url}" target="_blank" rel="noreferrer">${link.label}</a></li>`;
                  }).join("\n")}
                </ul>
              </article>
            </li>
          `;
        }).join("\n")}
      </ul>
    </div>
  </section>
  <section class="p-section-resources">
    <div class="p-section-resources__content">
      <h2 class="p-section-resources__title">Resources</h2>
      ${resourceCategoryList.map((resourceCategory)=>{
        const result=[
          `<h3 class="p-section-resources__sub-title">${resourceCategory.name}</h3>`,
          [
            `<ul class="p-section-resources__list">`,
            resourceCategory.items.map((item)=>{
              return `<li class="p-section-resources__item"><a href="${item.url}" target="_blank">${item.text}</a></li>`;
            }).join("\n")+"\n",
            `</ul>`,
          ].join("\n")+"\n",
        ]
        return result.join("\n")+"\n";
      }).join("\n")}
    </div>
  </section>
  <footer class="p-footer">
    <div class="p-footer__copyright">&copy; 2024 novogrammer</div>
  </footer>
</div>
`

App.initAsync().then(async ()=>{
  const app=new App();
  await app.initAsync();
  (window as any).app=app;
}).catch((error)=>{
  console.error(error);
})
