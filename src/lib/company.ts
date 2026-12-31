export const COMPANY_INFO = {
  nameNe: 'भूमिराज रियल इस्टेट प्रा. लि.',
  nameEn: 'Bhumiraj Real Estate Pvt. Ltd.',
  tagline: '१० वर्षको अनुभव, हजारौं ग्राहकको विश्वास र तपाईंको भविष्यप्रतिको हाम्रो प्रतिबद्धता।',
  address: 'Head Office: Pahalmanpur | Branch: Dhangadhi-7, Manera',
  phones: ['9858476888', '9804652116', '9814659158'],
  whatsappPrimary: '9779858476888',
  email: 'bhumijoshi686@gmail.com',
  aboutNe:
    'भूमिराज रियल इस्टेट प्रा. लि. विगत १० वर्षदेखि नेपालको रियल इस्टेट क्षेत्रमा विश्वासका साथ सेवा प्रदान गर्दै आएको एक प्रतिष्ठित कम्पनी हो। हामी जग्गा खरिद–बिक्री, घर बिक्री, प्लटिङ तथा रियल इस्टेट लगानीसम्बन्धी परामर्श र सेवा प्रदान गर्दै आएका छौं।',
  missionNe:
    'हाम्रो लक्ष्य ग्राहकलाई सुरक्षित, पारदर्शी र भरपर्दो सेवा उपलब्ध गराउँदै सही सम्पत्ति छनोट गर्न सहयोग गर्नु हो। इमानदारी, व्यावसायिकता र ग्राहक सन्तुष्टि नै हाम्रो सफलताको आधार हो।',
  offices: [
    {
      id: 'pahalmanpur',
      labelEn: 'Head Office',
      labelNe: 'मुख्य कार्यालय',
      nameEn: 'Pahalmanpur, Kailali',
      nameNe: 'पहलमानपुर, कैलाली',
      addressEn: 'Pahalmanpur, Ghodaghodi Municipality, Kailali',
      addressNe: 'पहलमानपुर, घोडाघोडी नगरपालिका, कैलाली',
      phone: '9858476888',
      hoursEn: 'Sun – Fri · 9:00 AM – 6:00 PM',
      hoursNe: 'आइत – शुक्र · बिहान ९:०० – बेलुका ६:००',
      mapQuery: 'Pahalmanpur,Kailali,Nepal',
      mapsUrl: 'https://maps.google.com/?q=Pahalmanpur,Kailali,Nepal',
    },
    {
      id: 'dhangadhi',
      labelEn: 'Branch Office',
      labelNe: 'शाखा कार्यालय',
      nameEn: 'Dhangadhi-7, Manera',
      nameNe: 'धनगढी-७, मनेरा',
      addressEn: 'Manera, Dhangadhi Sub-Metropolitan City-7, Kailali',
      addressNe: 'मनेरा, धनगढी उपमहानगरपालिका-७, कैलाली',
      phone: '9804652116',
      hoursEn: 'Sun – Fri · 9:00 AM – 6:00 PM',
      hoursNe: 'आइत – शुक्र · बिहान ९:०० – बेलुका ६:००',
      mapQuery: 'Manera,Dhangadhi,Kailali,Nepal',
      mapsUrl: 'https://maps.google.com/?q=Manera,Dhangadhi,Kailali,Nepal',
    },
  ],
};

export function getWhatsAppUrl(message: string, phone = COMPANY_INFO.whatsappPrimary) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
