export interface PrivacyLinkItem {
  label: string
  href: string
}

export interface PrivacySection {
  heading: string
  paragraphs: string[]
  items?: string[]
  links?: PrivacyLinkItem[]
}

export interface PrivacyNotice {
  id: string
  language: 'en' | 'pt-BR'
  title: string
  updatedAt: string
  sections: PrivacySection[]
}

export const PRIVACY_NOTICE_PATH = '/privacy'

const CONTROLLER_NAME = 'Thallysson Klein Flor'
const CONTACT_EMAIL = 'thallyssonklein@gmail.com'
const CONTACT_LINK: PrivacyLinkItem = { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }
const GOOGLE_POLICY_URL = 'https://policies.google.com/privacy'
const VERCEL_POLICY_URL = 'https://vercel.com/legal/privacy-policy'
const ANPD_URL = 'https://www.gov.br/anpd'

// Keep both languages in step, and keep the text true to what the code and the GA property actually do.
const ENGLISH_NOTICE: PrivacyNotice = {
  id: 'english',
  language: 'en',
  title: 'Online Voice Recorder privacy notice',
  updatedAt: 'Version 1.0, effective December 5, 2026',
  sections: [
    {
      heading: 'Who is responsible',
      paragraphs: [
        `${CONTROLLER_NAME}, a natural person, is the controller of the personal data described here. For any privacy question or request, write to:`,
      ],
      links: [CONTACT_LINK],
    },
    {
      heading: 'Your recordings',
      paragraphs: [
        'Recording and MP3 conversion happen in your browser. Your audio is not sent to us or to anyone else by this site.',
        'The microphone is used only after you start recording and allow it in your browser. The audio stays in the browser memory while the page is open, and closing or reloading the page discards it. A file you download stays on your device, under your control.',
      ],
    },
    {
      heading: 'Hosting',
      paragraphs: [
        'The site is hosted by Vercel, which receives your IP address and technical request data in order to deliver and protect the pages. Legal basis: legitimate interest in running the site securely (LGPD Art. 7, IX). Vercel keeps this data according to its own policy.',
      ],
      links: [{ label: 'Vercel privacy policy', href: VERCEL_POLICY_URL }],
    },
    {
      heading: 'Analytics, only if you accept',
      paragraphs: [
        'With your consent (LGPD Art. 7, I), we use Google Analytics 4 to produce usage statistics. It processes the pages you view and your interactions with them, browser and device information, approximate location and a random identifier stored in cookies.',
        'If you reject or do not choose, Google Analytics is not loaded. You can change your choice at any time with “Cookie settings” at the bottom of the page. Withdrawing consent stops new data from being sent and deletes the Google Analytics cookies, without affecting processing already carried out.',
      ],
      links: [{ label: 'Google privacy policy', href: GOOGLE_POLICY_URL }],
    },
    {
      heading: 'Cookies, browser storage and retention',
      paragraphs: ['Aggregated reports are not affected by the Google Analytics retention periods below.'],
      items: [
        'Cookies _ga and _ga_* (only with consent): up to 2 years; some browsers shorten this.',
        'Google Analytics event data: 2 months.',
        'Google Analytics user data: 14 months; this period may restart when you visit again.',
        'Your cookie choice: stored in your browser (local storage) until you clear it. It is necessary to remember what you decided.',
      ],
    },
    {
      heading: 'Sharing and international transfer',
      paragraphs: [
        'Data is handled by the providers named above: Vercel (hosting) and Google (analytics, only with consent). They may process it outside Brazil, including in the United States.',
      ],
    },
    {
      heading: 'Your rights (LGPD Art. 18)',
      paragraphs: [
        'Free of charge, you can ask us for the items below. We answer within the deadlines set by the LGPD and by the Brazilian data protection authority (ANPD), to which you can also complain.',
      ],
      items: [
        'Confirmation that we process your data, and access to it.',
        'Correction of incomplete, inaccurate or outdated data.',
        'Anonymization, blocking or deletion of unnecessary, excessive or unlawfully processed data.',
        'Portability of your data.',
        'Deletion of data processed with your consent, except where the law requires keeping it.',
        'Information about who we share data with.',
        'Information about the option of refusing consent and its consequences.',
        'Withdrawal of consent.',
        'Objection to processing that does not comply with the LGPD.',
      ],
      links: [CONTACT_LINK, { label: 'ANPD website', href: ANPD_URL }],
    },
    {
      heading: 'Children and teenagers',
      paragraphs: ['This site is not directed specifically at children and does not ask for your age or for an account.'],
    },
    {
      heading: 'Changes to this notice',
      paragraphs: [
        'We update the version and date above when this notice changes. If a change requires new consent, we will ask for it before applying it.',
      ],
    },
  ],
}

const PORTUGUESE_NOTICE: PrivacyNotice = {
  id: 'portugues',
  language: 'pt-BR',
  title: 'Aviso de privacidade do Online Voice Recorder',
  updatedAt: 'Versão 1.0, em vigor a partir de 5 de dezembro de 2026',
  sections: [
    {
      heading: 'Quem é o responsável',
      paragraphs: [
        `${CONTROLLER_NAME}, pessoa natural, é o controlador dos dados pessoais descritos aqui. Para qualquer dúvida ou pedido sobre privacidade, escreva para:`,
      ],
      links: [CONTACT_LINK],
    },
    {
      heading: 'Suas gravações',
      paragraphs: [
        'A gravação e a conversão para MP3 acontecem no seu navegador. Este site não envia o seu áudio para nós nem para terceiros.',
        'O microfone só é usado depois que você inicia a gravação e o autoriza no navegador. O áudio fica na memória do navegador enquanto a página está aberta, e fechar ou recarregar a página o descarta. O arquivo que você baixa fica no seu dispositivo, sob o seu controle.',
      ],
    },
    {
      heading: 'Hospedagem',
      paragraphs: [
        'O site é hospedado pela Vercel, que recebe o seu endereço IP e dados técnicos da requisição para entregar e proteger as páginas. Base legal: legítimo interesse em manter o site funcionando com segurança (LGPD, art. 7º, IX). A Vercel guarda esses dados conforme a política dela.',
      ],
      links: [{ label: 'Política de privacidade da Vercel', href: VERCEL_POLICY_URL }],
    },
    {
      heading: 'Estatísticas de uso, só se você aceitar',
      paragraphs: [
        'Com o seu consentimento (LGPD, art. 7º, I), usamos o Google Analytics 4 para gerar estatísticas de uso. Ele trata as páginas visitadas e as interações com elas, informações do navegador e do dispositivo, localização aproximada e um identificador aleatório guardado em cookies.',
        'Se você recusar ou não escolher, o Google Analytics não é carregado. Você pode mudar a escolha a qualquer momento em “Cookie settings”, no rodapé da página. A revogação interrompe o envio de novos dados e apaga os cookies do Google Analytics, sem afetar o tratamento já realizado.',
      ],
      links: [{ label: 'Política de privacidade do Google', href: GOOGLE_POLICY_URL }],
    },
    {
      heading: 'Cookies, armazenamento no navegador e prazos',
      paragraphs: ['Relatórios agregados não são afetados pelos prazos de retenção do Google Analytics abaixo.'],
      items: [
        'Cookies _ga e _ga_* (só com consentimento): até 2 anos; alguns navegadores reduzem esse prazo.',
        'Dados de eventos no Google Analytics: 2 meses.',
        'Dados de usuário no Google Analytics: 14 meses; o prazo pode recomeçar quando você volta a visitar.',
        'Sua escolha sobre cookies: guardada no seu navegador (armazenamento local) até você limpá-lo. É necessária para lembrar o que você decidiu.',
      ],
    },
    {
      heading: 'Compartilhamento e transferência internacional',
      paragraphs: [
        'Os dados são tratados pelos fornecedores citados acima: Vercel (hospedagem) e Google (estatísticas, só com consentimento). Eles podem tratá-los fora do Brasil, inclusive nos Estados Unidos.',
      ],
    },
    {
      heading: 'Seus direitos (LGPD, art. 18)',
      paragraphs: [
        'Gratuitamente, você pode nos pedir os itens abaixo. Respondemos nos prazos da LGPD e da Autoridade Nacional de Proteção de Dados (ANPD), à qual você também pode reclamar.',
      ],
      items: [
        'Confirmação de que tratamos os seus dados e acesso a eles.',
        'Correção de dados incompletos, inexatos ou desatualizados.',
        'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade.',
        'Portabilidade dos seus dados.',
        'Eliminação dos dados tratados com o seu consentimento, salvo quando a lei exigir a guarda.',
        'Informação sobre com quem compartilhamos dados.',
        'Informação sobre a possibilidade de não consentir e as consequências da recusa.',
        'Revogação do consentimento.',
        'Oposição a tratamento que descumpra a LGPD.',
      ],
      links: [CONTACT_LINK, { label: 'Site da ANPD', href: ANPD_URL }],
    },
    {
      heading: 'Crianças e adolescentes',
      paragraphs: ['Este site não é direcionado especificamente a crianças e não pede a sua idade nem cadastro.'],
    },
    {
      heading: 'Mudanças neste aviso',
      paragraphs: [
        'Atualizamos a versão e a data acima quando este aviso mudar. Se a mudança exigir novo consentimento, vamos pedi-lo antes de aplicá-la.',
      ],
    },
  ],
}

export const PRIVACY_NOTICES: PrivacyNotice[] = [ENGLISH_NOTICE, PORTUGUESE_NOTICE]
