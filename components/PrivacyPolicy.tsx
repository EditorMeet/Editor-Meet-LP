import React from 'react';
import Section from './Section';
import Button from './Button';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="pt-24 pb-20 bg-slate-900 min-h-screen text-slate-200">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <button 
            onClick={onBack}
            className="flex items-center text-amber-500 hover:text-amber-400 transition-colors font-bold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            トップページに戻る
          </button>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-12 border-b border-slate-700 pb-6">
          プライバシーポリシー
        </h1>

        <div className="space-y-10 leading-relaxed text-slate-300">
          <p>
            Editor Meet（以下「本サービス」といいます）は、本サービスの応募フォーム等を通じてご提供いただく個人情報について、以下の方針に基づき適切に取り扱います。
          </p>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">1. 取得する情報</h2>
            <p className="mb-4">本サービスは、応募フォーム等を通じて、以下の情報を取得する場合があります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>氏名</li>
              <li>メールアドレス</li>
              <li>X（旧Twitter）アカウント、ポートフォリオURLなどのリンク</li>
              <li>経歴・実績・得意分野・希望条件など、応募フォームに記載いただく内容</li>
              <li>アクセス状況を把握するためのクッキー等による情報（アクセス解析ツールを利用する場合）</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. 利用目的</h2>
            <p className="mb-4">取得した情報は、主に以下の目的で利用します。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>動画編集者としての登録審査・選考のため</li>
              <li>ご本人への連絡（合否連絡、追加質問、面談調整など）のため</li>
              <li>将来的な案件のご案内や、条件に合う案件が発生した際のご連絡のため</li>
              <li>本サービスの運営・改善のための分析や参考情報とするため</li>
            </ul>
            <p className="mt-4">上記以外の目的で利用する場合は、あらかじめその旨を明示し、ご本人の同意を得た上で利用します。</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. 第三者提供について</h2>
            <p className="mb-4">以下の場合を除き、取得した個人情報を第三者に提供することはありません。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>ご本人の同意がある場合</li>
              <li>法令に基づき開示が必要となる場合</li>
              <li>匿名加工情報・統計情報など、個人を特定できない形に加工したうえで提供する場合</li>
            </ul>
            <p className="mt-4 text-slate-400 text-sm">※実際にクライアントへご紹介する段階で、氏名や実績等を共有する場合は、個別に同意をいただいた上で行います。</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">4. 委託について</h2>
            <p>
              本サービスの運営上、サーバーやフォーム、アクセス解析等を外部サービスに委託する場合があります。この場合も、各サービスのプライバシーポリシーを確認した上で、適切に管理を行います。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">5. 個人情報の管理</h2>
            <p>
              取得した個人情報は、漏えい・滅失・毀損が起こらないよう、合理的な範囲で安全管理に努めます。
              不要となった情報は、適切な方法で削除・破棄します。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">6. 開示・訂正・削除のご希望について</h2>
            <p>
              ご本人から、提供されたご自身の情報の開示・訂正・削除等を希望される場合は、下記お問い合わせ先までご連絡ください。ご本人確認のうえ、合理的な範囲で速やかに対応します。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">7. プライバシーポリシーの変更</h2>
            <p>
              本ポリシーの内容は、法令の変更やサービスの改善などに応じて、予告なく変更される場合があります。変更後の内容は、本ページに掲載した時点から適用されます。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">8. お問い合わせ窓口</h2>
            <p className="mb-2">本ポリシーに関するお問い合わせは、下記までご連絡ください。</p>
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
              <p className="mb-1">運営者：堀内 颯太</p>
              <p>メールアドレス：editormeet@gmail.com</p>
            </div>
          </section>
        </div>

        <div className="mt-12 text-center">
           <Button onClick={onBack} variant="outline">
             トップページへ戻る
           </Button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;