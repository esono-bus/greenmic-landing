import React, { useState } from 'react';
import { Download, Heart, Zap, Mic, Globe, Code } from 'lucide-react';

export default function GreenMicLanding() {
  const [donated, setDonated] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white bg-opacity-95 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Mic className="w-8 h-8 text-green-600" />
            <span className="text-2xl font-bold text-green-600">GreenMic</span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-600 hover:text-green-600">機能</a>
            <a href="#download" className="text-gray-600 hover:text-green-600">ダウンロード</a>
            <a href="#faq" className="text-gray-600 hover:text-green-600">FAQ</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-block mb-4 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
          ✨ 無料＆オープンソース
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
          GreenMic
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          右Ctrlキーで音声をテキストに変換。<br />
          シームレスな音声入力を、すべてのアプリケーションで。
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://github.com/esono-bus/GreenMic/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition"
          >
            <Download className="w-5 h-5" />
            今すぐダウンロード
          </a>
          <a
            href="https://github.com/esono-bus/GreenMic"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-4 rounded-lg font-semibold transition"
          >
            <Code className="w-5 h-5" />
            GitHubで見る
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600 mb-12">
          <div>📦 v1.0.0</div>
          <div>🪟 Windows対応</div>
          <div>🐍 Python製</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">主な機能</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "簡単起動",
                desc: "右Ctrlキーを押すだけで音声認識開始"
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "どのアプリでも動作",
                desc: "Word、Excel、ブラウザ等すべてのアプリに対応"
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "完全無料",
                desc: "オープンソース。インストール料金・利用料金一切なし"
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition">
                <div className="text-green-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-4">今すぐ始めましょう</h2>
          <p className="text-lg mb-8 opacity-90">GreenMicはGitHubで公開されています。無料でダウンロード、インストール、使用できます。</p>

          <div className="bg-white bg-opacity-10 rounded-lg p-8 mb-8">
            <h3 className="text-xl font-semibold mb-4">システム要件</h3>
            <ul className="text-left max-w-md mx-auto space-y-2">
              <li>✅ Windows 10/11</li>
              <li>✅ Python 3.8以上</li>
              <li>✅ インターネット接続（音声認識用）</li>
              <li>✅ マイク</li>
            </ul>
          </div>

          <a
            href="https://github.com/esono-bus/GreenMic/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition"
          >
            <Download className="w-5 h-5" />
            最新版をダウンロード
          </a>
        </div>
      </section>

      {/* Donation Section */}
      <section className="bg-gradient-to-br from-pink-50 to-orange-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4">このプロジェクトをサポート</h2>
          <p className="text-lg text-gray-600 mb-8">
            GreenMicは無料で提供されていますが、開発継続・改善にご協力いただけると幸いです。
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg p-8 border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-4">💰 寄付する</h3>
              <p className="text-gray-600 mb-6">開発資金としてご利用いただきます</p>
              <button
                onClick={() => setDonated(true)}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                寄付を検討する
              </button>
              {donated && <p className="text-green-600 mt-4">✨ ご協力ありがとうございます！</p>}
            </div>

            <div className="bg-white rounded-lg p-8 border-2 border-green-300">
              <h3 className="text-2xl font-bold mb-4">⭐ スターをください</h3>
              <p className="text-gray-600 mb-6">GitHubでスターをつけていただくと、プロジェクトの認知が広がります</p>
              <a
                href="https://github.com/esono-bus/GreenMic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                GitHubをフォロー
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">よくある質問</h2>

          <div className="space-y-6">
            {[
              {
                q: "本当に無料ですか？",
                a: "はい、完全に無料です。GreenMicはオープンソースプロジェクトで、GitHubで公開されています。"
              },
              {
                q: "プライバシーは大丈夫？",
                a: "ローカルで動作するため、データがサーバーに保存されることはありません。Google Speech Recognition APIを使用していますが、通信はセキュアです。"
              },
              {
                q: "どうやってインストールしますか？",
                a: "GitHubのReleasesページからexeファイルをダウンロードしてインストールするか、ソースコードをクローンしてPythonで実行できます。"
              },
              {
                q: "バグを見つけたらどうする？",
                a: "GitHubのIssuesで報告していただけると幸いです。フィードバックをお待ちしています。"
              },
              {
                q: "新機能のリクエストはできますか？",
                a: "はい。GitHubのDiscussionsやIssuesでご提案ください。"
              }
            ].map((item, i) => (
              <details key={i} className="group border rounded-lg p-6 hover:border-green-300 transition">
                <summary className="cursor-pointer font-semibold text-lg flex justify-between items-center">
                  {item.q}
                  <span className="group-open:rotate-180 transition">▼</span>
                </summary>
                <p className="mt-4 text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Mic className="w-6 h-6 text-green-400" />
                <span className="font-bold text-white">GreenMic</span>
              </div>
              <p className="text-sm">シンプルで強力な音声入力アプリケーション</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">リンク</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://github.com/esono-bus/GreenMic" className="hover:text-green-400">GitHub</a></li>
                <li><a href="https://github.com/esono-bus/GreenMic/releases" className="hover:text-green-400">ダウンロード</a></li>
                <li><a href="https://github.com/esono-bus/GreenMic/issues" className="hover:text-green-400">Issue トラッカー</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">開発者</h4>
              <p className="text-sm">esono-bus</p>
              <p className="text-sm text-gray-400">e.sonobe@en-ei.co.jp</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>&copy; 2026 GreenMic. Released under MIT License.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
