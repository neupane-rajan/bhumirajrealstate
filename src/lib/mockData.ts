import type { PlotItem, PlotLayoutRow } from '@/components/PlotLayoutMap';

export interface MockProperty {
  id: number;
  title: string;
  description: string;
  price: number | null;
  address: string;
  titleNp: string | null;
  descriptionNp: string | null;
  addressNp: string | null;
  locationLink: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: string | null;
  roadAccess: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  category: { name: string };
  status: { name: string };
  images: { image_url: string }[];
  property_amenities: { amenity: { name: string } }[];
  plots?: PlotItem[];
  plotLayout?: PlotLayoutRow[];
}

export const MOCK_PROPERTIES: MockProperty[] = [
  {
    id: 1,
    title: 'Modern 2.5 Storey Residence in Dhangadhi-7',
    titleNp: 'धनगढी-७, मनेरामा आधुनिक २.५ तले घर',
    description:
      'Architect-designed earthquake-resistant home located in a peaceful residential pocket of Manera. Features a bright living hall, modular kitchen, spacious parking for 2 cars, and rooftop terrace.',
    descriptionNp:
      'मनेराको शान्त आवासीय क्षेत्रमा अवस्थित भूकम्प प्रतिरोधी आधुनिक घर। उज्यालो लिभिङ हल, मोड्युलर किचन, २ वटा कार पार्किङ र रुफटप टेरेस सहित।',
    price: 16500000,
    address: 'Manera, Dhangadhi-7, Kailali',
    addressNp: 'मनेरा, धनगढी-७, कैलाली',
    locationLink: 'https://maps.google.com/?q=Manera,Dhangadhi,Kailali,Nepal',
    bedrooms: 4,
    bathrooms: 3,
    area: '14 Dhur',
    roadAccess: '20 ft Pitched Road',
    isPublished: true,
    isFeatured: true,
    category: { name: 'House' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: '20 ft Pitched Road' } },
      { amenity: { name: 'Car Parking (2)' } },
      { amenity: { name: 'Modular Kitchen' } },
      { amenity: { name: 'Solar Water Heater' } },
      { amenity: { name: 'Drinking Water' } },
      { amenity: { name: 'Electricity Backup' } },
    ],
  },
  {
    id: 2,
    title: 'Prime Residential Plotting in Pahalmanpur',
    titleNp: 'पहलमानपुरमा उत्कृष्ट आवासीय प्लटिङ',
    description:
      'Well-planned residential plots with clear Lalpurja, 20 ft wide gravel/pitched internal roads, drainage, and electricity poles installed. Ideal for immediate home construction or long-term investment.',
    descriptionNp:
      'स्पष्ट लालपुर्जा, २० फिट चौडा बाटो, ढल निकास र बिजुलीको पोल सहितको व्यवस्थित आवासीय प्लटिङ। तुरुन्त घर बनाउन वा लगानीको लागि उपयुक्त।',
    price: 2200000,
    address: 'Pahalmanpur, Ghodaghodi, Kailali',
    addressNp: 'पहलमानपुर, घोडाघोडी, कैलाली',
    locationLink: 'https://maps.google.com/?q=Pahalmanpur,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '10 Dhur',
    roadAccess: '20 ft Internal Road',
    isPublished: true,
    isFeatured: true,
    category: { name: 'Land / Plotting' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Clear Lalpurja' } },
      { amenity: { name: '20 ft Road Access' } },
      { amenity: { name: 'Drainage System' } },
      { amenity: { name: 'Electricity Line' } },
    ],
    plots: [
      { id: 1, plotNumber: 'A-1', area: 6, price: 3000000, status: 'SOLD' },
      { id: 2, plotNumber: 'A-2', area: 5, price: 2600000, status: 'AVAILABLE' },
      { id: 3, plotNumber: 'A-3', area: 5, price: 2600000, status: 'AVAILABLE' },
      { id: 4, plotNumber: 'A-4', area: 6.5, price: 3400000, status: 'RESERVED' },
      { id: 5, plotNumber: 'B-1', area: 5, price: 2800000, status: 'AVAILABLE' },
      { id: 6, plotNumber: 'B-2', area: 4.5, price: 2300000, status: 'SOLD' },
      { id: 7, plotNumber: 'B-3', area: 4.5, price: 2300000, status: 'AVAILABLE' },
      { id: 8, plotNumber: 'B-4', area: 4.5, price: 2300000, status: 'AVAILABLE' },
      { id: 9, plotNumber: 'B-5', area: 5, price: 2800000, status: 'AVAILABLE' },
      { id: 10, plotNumber: 'C-1', area: 7, price: 3100000, status: 'AVAILABLE' },
      { id: 11, plotNumber: 'C-2', area: 7, price: 3100000, status: 'SOLD' },
      { id: 12, plotNumber: 'C-3', area: 7, price: 3100000, status: 'AVAILABLE' },
    ],
    plotLayout: [
      { type: 'plots', plotIds: [1, 2, 3, 4] },
      { type: 'road', labelEn: '20 ft Main Road', labelNe: '२० फिट मुख्य सडक' },
      { type: 'plots', plotIds: [5, 6, 7, 8, 9] },
      { type: 'road', labelEn: '13 ft Road', labelNe: '१३ फिट सडक' },
      { type: 'plots', plotIds: [10, 11, 12] },
    ],
  },
  {
    id: 3,
    title: 'Highway-Front Commercial Space in Attariya',
    titleNp: 'अत्तरियामा राजमार्ग सँगै जोडिएको व्यावसायिक जग्गा',
    description:
      'High-visibility commercial property touching the East-West Highway near Attariya Chowk. Suitable for a showroom, bank branch, hotel, or multi-storey office complex.',
    descriptionNp:
      'पूर्व-पश्चिम राजमार्ग सँगै जोडिएको उच्च व्यावसायिक सम्भावना भएको जग्गा। शोरुम, बैंक, होटल वा कार्यालय भवनका लागि उपयुक्त।',
    price: null, // Contact for Price
    address: 'Attariya Chowk, Kailali',
    addressNp: 'अत्तरिया चोक, कैलाली',
    locationLink: 'https://maps.google.com/?q=Attariya,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '1.5 Kattha',
    roadAccess: 'Highway Touch',
    isPublished: true,
    isFeatured: true,
    category: { name: 'Commercial' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Highway Frontage' } },
      { amenity: { name: '3-Phase Electricity' } },
      { amenity: { name: 'Heavy Vehicle Access' } },
    ],
  },
  {
    id: 4,
    title: 'Family Bungalow with Garden in Campus Road',
    titleNp: 'क्याम्पस रोडमा बगैंचा सहितको आकर्षक बंगला',
    description:
      'Spacious single-family bungalow featuring a landscaped front lawn, sunlit dining area, wooden staircase, and quiet neighborhood just 5 minutes from the main market.',
    descriptionNp:
      'अगाडि हरियाली बगैंचा, फराकिलो डाइनिङ र शान्त वातावरण भएको सुन्दर पारिवारिक घर। मुख्य बजारबाट मात्र ५ मिनेटको दूरीमा।',
    price: 13800000,
    address: 'Campus Road, Dhangadhi, Kailali',
    addressNp: 'क्याम्पस रोड, धनगढी, कैलाली',
    locationLink: 'https://maps.google.com/?q=Dhangadhi,Kailali,Nepal',
    bedrooms: 3,
    bathrooms: 3,
    area: '12 Dhur',
    roadAccess: '16 ft Pitched Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'House' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Private Garden' } },
      { amenity: { name: 'Car Parking' } },
      { amenity: { name: '24/7 Water Supply' } },
      { amenity: { name: 'Compound Wall' } },
    ],
  },
  {
    id: 5,
    title: 'Minimalist 3BHK Apartment Floor for Rent',
    titleNp: 'भाडामा आधुनिक ३ बीएचके फ्ल्याट',
    description:
      'Newly renovated bright apartment floor with large balcony, AC wiring, modern bathrooms, and dedicated two-wheeler parking. Ideal for small families or professionals.',
    descriptionNp:
      'ठूलो बाल्कोनी, आधुनिक बाथरुम र पार्किङ सुविधा सहितको नयाँ ३ बीएचके फ्ल्याट भाडामा।',
    price: 35000,
    address: 'Hasanpur, Dhangadhi-5, Kailali',
    addressNp: 'हसनपुर, धनगढी-५, कैलाली',
    locationLink: 'https://maps.google.com/?q=Hasanpur,Dhangadhi,Nepal',
    bedrooms: 3,
    bathrooms: 2,
    area: '1,450 sq.ft',
    roadAccess: '18 ft Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Apartment' },
    status: { name: 'For Rent' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      },
      {
        image_url:
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Balcony' } },
      { amenity: { name: 'Attached Bathroom' } },
      { amenity: { name: 'Bike Parking' } },
      { amenity: { name: 'Quiet Neighborhood' } },
    ],
  },
  {
    id: 6,
    title: 'Peaceful Farmhouse Land Near Sukkhad',
    titleNp: 'सुख्खड नजिक फार्महाउसको लागि शान्त जग्गा',
    description:
      'Fertile flat parcel surrounded by greenery with easy road access and water availability. Perfect for a private farmhouse, resort, or agricultural investment.',
    descriptionNp:
      'हरियालीले घेरिएको समथर र उर्वर जग्गा। निजी फार्महाउस, रिसोर्ट वा कृषि लगानीका लागि अत्यन्त उपयुक्त।',
    price: null, // Contact for Price
    address: 'Sukkhad, Ghodaghodi, Kailali',
    addressNp: 'सुख्खड, घोडाघोडी, कैलाली',
    locationLink: 'https://maps.google.com/?q=Sukkhad,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '5 Kattha',
    roadAccess: '14 ft Gravel Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Land / Plotting' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Flat Terrain' } },
      { amenity: { name: 'Water Source Nearby' } },
      { amenity: { name: 'Clear Boundary' } },
    ],
  },
  {
    id: 7,
    title: 'Manera Green City Plotting — Phase II',
    titleNp: 'मनेरा ग्रिन सिटी प्लटिङ — दोस्रो चरण',
    description:
      'Newly opened 18-plot residential plotting project in Dhangadhi-7, Manera with 20 ft main road, 13 ft branch roads, drainage, and ready-to-register Lalpurja.',
    descriptionNp:
      'धनगढी-७ मनेरामा २० फिट मुख्य सडक, १३ फिट शाखा बाटो, ढल निकास र तुरुन्त नामसारी हुने लालपुर्जा सहितको १८ प्लटको नयाँ आवासीय प्लटिङ।',
    price: 2400000,
    address: 'Manera, Dhangadhi-7, Kailali',
    addressNp: 'मनेरा, धनगढी-७, कैलाली',
    locationLink: 'https://maps.google.com/?q=Manera,Dhangadhi,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '4.5 – 7 Dhur',
    roadAccess: '20 ft Main & 13 ft Branch',
    isPublished: true,
    isFeatured: true,
    category: { name: 'Plot Project / Plotting' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: '20 ft Main Road' } },
      { amenity: { name: 'Drainage System' } },
      { amenity: { name: 'Electricity & Water' } },
      { amenity: { name: 'Immediate Pass' } },
    ],
    plots: [
      { id: 101, plotNumber: 'A-1', area: 5, price: 2500000, status: 'SOLD' },
      { id: 102, plotNumber: 'A-2', area: 5, price: 2500000, status: 'AVAILABLE' },
      { id: 103, plotNumber: 'A-3', area: 5, price: 2500000, status: 'AVAILABLE' },
      { id: 104, plotNumber: 'A-4', area: 5.5, price: 2700000, status: 'RESERVED' },
      { id: 105, plotNumber: 'A-5', area: 5.5, price: 2700000, status: 'AVAILABLE' },
      { id: 106, plotNumber: 'A-6', area: 6, price: 3000000, status: 'AVAILABLE' },
      { id: 107, plotNumber: 'B-1', area: 4.5, price: 2400000, status: 'AVAILABLE' },
      { id: 108, plotNumber: 'B-2', area: 4.5, price: 2400000, status: 'SOLD' },
      { id: 109, plotNumber: 'B-3', area: 4.5, price: 2400000, status: 'AVAILABLE' },
      { id: 110, plotNumber: 'B-4', area: 5, price: 2600000, status: 'RESERVED' },
      { id: 111, plotNumber: 'B-5', area: 5, price: 2600000, status: 'AVAILABLE' },
      { id: 112, plotNumber: 'B-6', area: 5, price: 2600000, status: 'AVAILABLE' },
    ],
    plotLayout: [
      { type: 'plots', plotIds: [101, 102, 103, 104, 105, 106] },
      { type: 'road', labelEn: '20 ft Main Road', labelNe: '२० फिट मुख्य सडक' },
      { type: 'plots', plotIds: [107, 108, 109, 110, 111, 112] },
    ],
  },
  {
    id: 8,
    title: 'Single Residential Land in Taranagar, Dhangadhi',
    titleNp: 'तारानगर, धनगढीमा एकल आवासीय जग्गा बिक्रीमा',
    description:
      'South-facing single residential plot in a well-developed neighborhood of Taranagar with 16 ft blacktopped road and boundary wall.',
    descriptionNp:
      'तारानगरको विकसित आवासीय क्षेत्रमा १६ फिट कालोपत्रे बाटो र कम्पाउन्ड वाल सहितको दक्षिण मोहडाको एकल जग्गा।',
    price: 5800000,
    address: 'Taranagar, Dhangadhi-5, Kailali',
    addressNp: 'तारानगर, धनगढी-५, कैलाली',
    locationLink: 'https://maps.google.com/?q=Taranagar,Dhangadhi,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '15 Dhur',
    roadAccess: '16 ft Pitched Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'South Facing' } },
      { amenity: { name: '16 ft Pitched Road' } },
      { amenity: { name: 'Boundary Wall' } },
    ],
  },
  {
    id: 9,
    title: 'East-Facing Residential Land in Boradandi, Dhangadhi-3',
    titleNp: 'बोराडाँडी, धनगढी-३ मा पूर्व मोहडाको आवासीय जग्गा',
    description:
      'Clean square-shaped residential parcel in Boradandi with 18 ft blacktopped road, municipal water line, and peaceful surroundings near schools and clinics.',
    descriptionNp:
      'बोराडाँडीमा १८ फिट कालोपत्रे बाटो, खानेपानी र विद्यालय नजिकको शान्त वातावरणमा चारकुने मिलेको पूर्व मोहडाको आवासीय जग्गा।',
    price: 4200000,
    address: 'Boradandi, Dhangadhi-3, Kailali',
    addressNp: 'बोराडाँडी, धनगढी-३, कैलाली',
    locationLink: 'https://maps.google.com/?q=Boradandi,Dhangadhi,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '12 Dhur',
    roadAccess: '18 ft Pitched Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'East Facing' } },
      { amenity: { name: '18 ft Pitched Road' } },
      { amenity: { name: 'Municipal Water' } },
    ],
  },
  {
    id: 10,
    title: 'Corner Commercial Land in Malakheti, Attariya',
    titleNp: 'मालाखेती, अत्तरियामा कर्नर व्यावसायिक जग्गा',
    description:
      'Two-side road corner land just 200 meters from the main highway in Malakheti. Ideal for wholesale store, clinic, or mixed-use building.',
    descriptionNp:
      'मालाखेतीमा मुख्य राजमार्गबाट मात्र २०० मिटर भित्र दुई तर्फ बाटो भएको कर्नर व्यावसायिक जग्गा।',
    price: 7500000,
    address: 'Malakheti, Godawari-2, Kailali',
    addressNp: 'मालाखेती, गोदावरी-२, कैलाली',
    locationLink: 'https://maps.google.com/?q=Malakheti,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '1 Kattha',
    roadAccess: '20 ft & 13 ft Corner Road',
    isPublished: true,
    isFeatured: true,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Corner Plot' } },
      { amenity: { name: '20 ft Road Access' } },
      { amenity: { name: '3-Phase Electricity' } },
    ],
  },
  {
    id: 11,
    title: '1 Kattha Flat Land in Tikapur Municipality',
    titleNp: 'टीकापुर नगरपालिकामा १ कठ्ठा समथर जग्गा',
    description:
      'Well-elevated residential land in a clean planned block of Tikapur with 20 ft gravel road and easy access to Tikapur Park and main bazaar.',
    descriptionNp:
      'टीकापुरको व्यवस्थित क्षेत्रमा २० फिट ग्राभेल बाटो भएको १ कठ्ठा समथर आवासीय जग्गा।',
    price: 3600000,
    address: 'Block-B, Tikapur-1, Kailali',
    addressNp: 'ब्लक-बी, टीकापुर-१, कैलाली',
    locationLink: 'https://maps.google.com/?q=Tikapur,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '1 Kattha',
    roadAccess: '20 ft Gravel Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Flat Terrain' } },
      { amenity: { name: '20 ft Road' } },
      { amenity: { name: 'Clear Lalpurja' } },
    ],
  },
  {
    id: 12,
    title: 'Investment Land Near Lamki Bazaar',
    titleNp: 'लम्की बजार नजिक लगानीको लागि उत्कृष्ट जग्गा',
    description:
      'Affordable high-growth parcel near Lamki Chowk with 16 ft road access. Great option for medium-term appreciation or residential build.',
    descriptionNp:
      'लम्की चोक नजिक १६ फिट बाटो भएको किफायती तथा भविष्यमा राम्रो मूल्य बढ्ने जग्गा।',
    price: null,
    address: 'Lamki Chuha-1, Kailali',
    addressNp: 'लम्की चुहा-१, कैलाली',
    locationLink: 'https://maps.google.com/?q=Lamki,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '16 Dhur',
    roadAccess: '16 ft Gravel Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: '16 ft Road' } },
      { amenity: { name: 'Electricity Nearby' } },
    ],
  },
  {
    id: 13,
    title: 'Scenic Hillside Land in Godawari Foothills',
    titleNp: 'गोदावरी फेदीमा रमणीय पहाडी दृश्य सहितको जग्गा',
    description:
      'Peaceful green parcel with fresh air and panoramic views near Godawari Dham. Suitable for a weekend retreat, homestay, or organic farm.',
    descriptionNp:
      'गोदावरी धाम नजिक हरियाली र स्वच्छ हावापानी भएको रमणीय जग्गा। होमस्टे वा निजी विश्रामस्थलका लागि उपयुक्त।',
    price: 4900000,
    address: 'Godawari-4, Kailali',
    addressNp: 'गोदावरी-४, कैलाली',
    locationLink: 'https://maps.google.com/?q=Godawari,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '2 Kattha',
    roadAccess: '14 ft Approach Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Scenic View' } },
      { amenity: { name: 'Natural Water' } },
    ],
  },
  {
    id: 14,
    title: 'Ready-to-Build Land in Jugeda, Dhangadhi-12',
    titleNp: 'जुगेडा, धनगढी-१२ मा घर बनाउन तयार जग्गा',
    description:
      'Level residential land in a fast-growing community of Jugeda with 16 ft road, electricity pole at the corner, and clear single-owner title.',
    descriptionNp:
      'जुगेडाको बढ्दो आवासीय क्षेत्रमा १६ फिट बाटो, बिजुली र एकल स्वामित्वको स्पष्ट लालपुर्जा भएको घर बनाउन तयार जग्गा।',
    price: 2900000,
    address: 'Jugeda, Dhangadhi-12, Kailali',
    addressNp: 'जुगेडा, धनगढी-१२, कैलाली',
    locationLink: 'https://maps.google.com/?q=Dhangadhi,Kailali,Nepal',
    bedrooms: null,
    bathrooms: null,
    area: '10 Dhur',
    roadAccess: '16 ft Gravel Road',
    isPublished: true,
    isFeatured: false,
    category: { name: 'Single Land' },
    status: { name: 'For Sale' },
    images: [
      {
        image_url:
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      },
    ],
    property_amenities: [
      { amenity: { name: 'Single Owner' } },
      { amenity: { name: '16 ft Road' } },
      { amenity: { name: 'Electricity Line' } },
    ],
  },
];

export interface MockBlog {
  id: number;
  title: string;
  titleNp: string;
  excerpt: string;
  excerptNp: string;
  content: string;
  contentNp: string;
  image: string;
  createdAt: string;
}

export const MOCK_BLOGS: MockBlog[] = [
  {
    id: 1,
    title: 'Things to Check Before Buying Land in Kailali',
    titleNp: 'कैलालीमा जग्गा किन्नु अघि ध्यान दिनुपर्ने कुराहरू',
    excerpt:
      'A practical checklist covering Lalpurja verification, road access, and local ward records.',
    excerptNp:
      'लालपुर्जा जाँच, बाटोको पहुँच र वडा कार्यालयको अभिलेख सम्बन्धी व्यावहारिक जानकारी।',
    content: `Buying land is one of the biggest financial decisions a family makes, and taking time to verify every document upfront saves years of stress. In Kailali—whether you are looking in Dhangadhi, Pahalmanpur, or Attariya—there are five essential checks every buyer should complete before paying an advance.

1. Verify the Original Lalpurja (Land Ownership Certificate): Always inspect the original Lalpurja in person and confirm the owner's citizenship details match the name on the certificate.

2. Match the Trace Map (Napi Naksa): Request a fresh trace map from the Survey Office (Napi Karyalaya) and verify that the plot's shape, Kitta number, and legal road width on paper match what you see on the ground.

3. Check for Bank Liens or Disputes (Rokka): Visit the Land Revenue Office (Malpot) to confirm the land is free from bank mortgages, court stays, or family partition claims.

4. Inspect Drainage & Flood Elevation: Especially in the Terai, visit the site during or after rain if possible, and check surrounding drainage levels and road height.

5. Confirm Ward & Tax Clearance: Ensure all annual land taxes (Malpot Tirja) are up to date and obtain a Charkilla (four-boundary) verification from the local ward office.

Working with an experienced local agency like Bhumiraj Real Estate Pvt. Ltd. ensures every plot you inspect comes with clear documentation and transparent guidance from start to finish.`,
    contentNp: `जग्गा खरिद गर्नु कुनै पनि परिवारको लागि जीवनकै महत्वपूर्ण आर्थिक निर्णय हो। कैलालीका धनगढी, पहलमानपुर, अत्तरिया वा आसपासका क्षेत्रमा जग्गा किन्नु अघि बैना दिनुभन्दा पहिले नै सम्पूर्ण कागजात र स्थलगत अवस्था यकिन गर्नु अत्यावश्यक हुन्छ।

१. सक्कल लालपुर्जाको जाँच: सधैं जग्गाधनीको सक्कल लालपुर्जा र नागरिकता भिडाएर हेर्नुहोस्। जग्गा एकल स्वामित्वमा छ वा संयुक्त स्वामित्वमा छ भन्ने स्पष्ट हुनुहोस्।

२. नापी नक्सा (ट्रेस नक्सा) भिडान: नापी कार्यालयबाट ताजा ट्रेस नक्सा निकालेर कित्ता नम्बर, जग्गाको आकार र नक्सामा कायम भएको बाटोको चौडाइ फिल्डसँग मिल्छ कि मिल्दैन जाँच गर्नुहोस्।

३. मालपोतमा रोक्का वा धितो जाँच: जग्गा कुनै बैंक, सहकारी वा अदालतबाट रोक्का छ कि छैन भन्ने मालपोत कार्यालयबाट यकिन गरेर मात्र कारोबार अगाडि बढाउनुहोस्।

४. निकास र जग्गाको उचाइ: तराई क्षेत्रमा बसोबासको लागि जग्गा किन्दा वर्षायाममा पानी जम्ने समस्या छ कि छैन र ढल निकासको व्यवस्था कस्तो छ भनी अवलोकन गर्नुहोस्।

५. मालपोत रसिद र चारकिल्ला: हालसालैको मालपोत तिरेको रसिद र वडा कार्यालयको चारकिल्ला सिफारिस अद्यावधिक रहेको सुनिश्चित गर्नुहोस्।

भूमिराज रियल इस्टेट प्रा. लि. ले विगत १० वर्षदेखि ग्राहकहरूलाई सुरक्षित, पारदर्शी र भरपर्दो कागजी प्रक्रिया सहित सही सम्पत्ति छनोट गर्न सहयोग गर्दै आएको छ।`,
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-01',
  },
  {
    id: 2,
    title: 'Why Dhangadhi & Pahalmanpur Are Growing Real Estate Hubs',
    titleNp: 'धनगढी र पहलमानपुर किन रियल इस्टेटको प्रमुख केन्द्र बन्दैछन्?',
    excerpt:
      'Infrastructure growth, highway connectivity, and residential demand in Sudurpashchim.',
    excerptNp:
      'सुदूरपश्चिममा पूर्वाधार विकास, राजमार्ग विस्तार र आवासीय मागको अवस्था।',
    content: `Over the past few years, Sudurpashchim Province has experienced steady urban and commercial expansion, placing Dhangadhi and Pahalmanpur at the center of real estate demand.

Dhangadhi—especially wards like Manera (Ward 7), Taranagar, and Hasanpur—has seen rapid development in paved internal roads, schools, hospitals, and retail centers. Families relocating from neighboring hill districts for education and healthcare consistently look for ready-to-build residential plots with 16 to 20 ft road access.

Meanwhile, Pahalmanpur along the East-West Highway has emerged as a strategic hub for both affordable residential plotting and commercial investment. Lower entry prices compared to core city centers, combined with highway connectivity and expanding local markets, make Pahalmanpur attractive for buyers planning 3 to 5 years ahead.

Whether you are purchasing a home plot for immediate construction or holding land for long-term appreciation, focusing on clear road access and verified ward infrastructure remains the smartest strategy.`,
    contentNp: `पछिल्ला केही वर्षयता सुदूरपश्चिम प्रदेशमा तीव्र शहरीकरण र व्यापारिक विस्तार भइरहेको छ, जसका कारण धनगढी र पहलमानपुर रियल इस्टेट लगानी तथा बसोबासको प्रमुख केन्द्र बन्दै गएका छन्।

धनगढी उपमहानगरपालिकाको मनेरा (वडा ७), तारानगर, हसनपुर र बोराडाँडी क्षेत्रमा कालोपत्रे सडक, गुणस्तरीय विद्यालय, अस्पताल र बजारको सुविधा विस्तारसँगै आवासीय जग्गाको माग लगातार बढिरहेको छ। पहाडी जिल्लाहरूबाट शिक्षा, स्वास्थ्य र रोजगारीका लागि बसाइँ सरेर आउने परिवारहरूको पहिलो रोजाइ १६ देखि २० फिट बाटो भएको व्यवस्थित जग्गा हुने गरेको छ।

त्यसैगरी, पूर्व-पश्चिम राजमार्गमा अवस्थित पहलमानपुर क्षेत्र किफायती आवासीय प्लटिङ र व्यावसायिक लगानीका लागि उत्कृष्ट गन्तव्य बनेको छ। मुख्य शहरको तुलनामा कम मूल्यमा फराकिलो जग्गा पाइने र भविष्यमा उच्च प्रतिफल मिल्ने भएकाले लगानीकर्ताहरूको आकर्षण यहाँ बढ्दो छ।

तुरुन्त घर बनाउन होस् वा दीर्घकालीन लगानीका लागि, स्पष्ट बाटो र आधारभूत पूर्वाधार भएको जग्गा छनोट गर्नु नै सधैं सुरक्षित मानिन्छ।`,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-15',
  },
  {
    id: 3,
    title: 'Understanding Kattha, Dhur & Aana Land Measurements',
    titleNp: 'कठ्ठा, धुर र आना जग्गा नापजोखको सरल जानकारी',
    excerpt:
      'A quick reference guide to convert between Terai and hill-region land units used across Nepal.',
    excerptNp:
      'नेपालमा प्रयोग हुने तराई र पहाडका जग्गा नापजोख इकाइहरू बुझ्ने सरल निर्देशिका।',
    content: `If you are comparing property listings across Nepal, you will notice that Terai districts like Kailali use Bigha, Kattha, and Dhur, whereas Kathmandu and hill districts use Ropani, Aana, Paisa, and Dam. Understanding how these units convert makes comparing prices effortless.

In the Terai system:
• 1 Dhur = 182.25 sq.ft (approx. 16.93 sq. meters)
• 1 Kattha = 20 Dhur = 3,645 sq.ft (approx. 338.63 sq. meters)
• 1 Bigha = 20 Kattha = 72,900 sq.ft

For comparison with the hill (Ropani–Aana) system:
• 1 Aana = 342.25 sq.ft (roughly 1.88 Dhur)
• 1 Kattha is approximately 10.65 Aana
• 1 Ropani = 16 Aana = 5,476 sq.ft (about 1.5 Kattha)

When buying a residential plot in Dhangadhi or Pahalmanpur, 5 to 10 Dhur is typically comfortable for a modern family home with parking, while 1 Kattha or more provides ample space for a garden or commercial storefront.`,
    contentNp: `नेपालका विभिन्न भागमा जग्गाको मूल्य र क्षेत्रफल तुलना गर्दा तराई र पहाडी क्षेत्रको नापजोख इकाइ फरक-फरक हुने भएकाले कहिलेकाहीँ अलमल हुन सक्छ। कैलाली लगायत तराईका जिल्लाहरूमा बिघा, कठ्ठा र धुर प्रयोग हुन्छ भने काठमाडौं र पहाडी जिल्लाहरूमा रोपनी, आना, पैसा र दाम प्रयोग गरिन्छ।

तराईको नापजोख प्रणाली:
• १ धुर = १८२.२५ वर्ग फिट (करिब १६.९३ वर्ग मिटर)
• १ कठ्ठा = २० धुर = ३,६४५ वर्ग फिट
• १ बिघा = २० कठ्ठा = ७२,९०० वर्ग फिट

पहाडी प्रणाली (रोपनी–आना) सँगको तुलना:
• १ आना = ३४२.२५ वर्ग फिट (करिब १.८८ धुर)
• १ कठ्ठा = करिब १०.६५ आना
• १ रोपनी = १६ आना = ५,४७६ वर्ग फिट (करिब १.५ कठ्ठा)

धनगढी वा पहलमानपुरमा आधुनिक पारिवारिक घर र पार्किङको लागि ५ देखि १० धुर जग्गा पर्याप्त मानिन्छ भने बगैंचा वा व्यावसायिक प्रयोजनका लागि १ कठ्ठा वा सोभन्दा बढी क्षेत्रफल उपयुक्त हुन्छ।`,
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-22',
  },
  {
    id: 4,
    title: 'How to Verify a Lalpurja & Trace Map (Napi Naksa)',
    titleNp: 'लालपुर्जा र नापी नक्सा कसरी जाँच गर्ने?',
    excerpt:
      'Step-by-step guide to checking Malpot and Napi records before paying any advance.',
    excerptNp:
      'बैना दिनु अघि मालपोत र नापी कार्यालयको अभिलेख जाँच गर्ने सरल तरिका।',
    content: `Even when a plot looks perfect on a site visit, the legal boundaries on paper are what truly matter. Before signing an agreement or handing over a booking amount, take a systematic approach to document verification.

Start by asking the seller for a copy of the Lalpurja and the most recent Malpot tax receipt. Using the Ward number and Kitta (plot) number, obtain an official trace map (Napi Naksa) from the Survey Office. On the trace map, check two critical things: first, whether the plot actually touches a public road (Goretto or Sadak) and second, the exact recorded width of that road. Sometimes a wide gravel road on the ground is narrower on the official map, which can affect bank loans later.

Next, have an Amin (licensed surveyor) measure the physical boundaries on-site and place temporary pegs so you know the exact area matches the Lalpurja. Finally, confirm at the Malpot office that there is no active Rokka (restriction) on the Kitta before completing your Rajinama (deed transfer).`,
    contentNp: `स्थलगत अवलोकनमा जग्गा जतिसुकै राम्रो देखिए पनि कानुनी रूपमा कागजात र नक्सामा कायम भएको सीमाना नै वास्तविक आधार हो। बैना कागज गर्नु वा रकम बुझाउनु अघि व्यवस्थित रूपमा कागजात जाँच गर्नु बुद्धिमानी हुन्छ।

सुरुमा जग्गाधनीसँग लालपुर्जाको प्रतिलिपि र पछिल्लो वर्षको मालपोत तिरेको रसिद माग्नुहोस्। सोही वडा र कित्ता नम्बरको आधारमा नापी कार्यालयबाट आधिकारिक ट्रेस नक्सा निकाल्नुहोस्। नक्सामा मुख्य दुई कुरा हेर्नुपर्छ: पहिलो, जग्गामा सार्वजनिक बाटो छोइएको छ कि छैन र दोस्रो, नक्सामा बाटोको चौडाइ कति फिट कायम छ। कहिलेकाहीँ फिल्डमा फराकिलो देखिएको बाटो नक्सामा सानो हुन सक्छ, जसले पछि बैंक कर्जा लिँदा समस्या पार्न सक्छ।

त्यसपछि अमिन (सर्भेयर) मार्फत फिल्डमा जग्गा नापजाँच गरी किला ठोकेर क्षेत्रफल यकिन गर्नुहोस्। अन्त्यमा मालपोत कार्यालयबाट जग्गामा कुनै रोक्का नरहेको पुष्टि भएपछि मात्र राजीनामा पास प्रक्रिया पूरा गर्नुहोस्।`,
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-25',
  },
  {
    id: 5,
    title: 'Single Land vs. Plotting Project: Which Should You Choose?',
    titleNp: 'एकल जग्गा कि प्लटिङ: तपाईंको लागि कुन उपयुक्त?',
    excerpt:
      'Comparing road width, drainage, immediate pass, and resale potential for buyers.',
    excerptNp:
      'बाटोको चौडाइ, ढल निकास, तुरुन्त नामसारी र भविष्यको मूल्य वृद्धिको तुलना।',
    content: `Buyers in Kailali often ask whether it is better to buy a plot inside a planned plotting project or purchase a standalone single parcel from an individual owner. Both options have distinct advantages depending on your timeline and budget.

Planned Plotting Projects:
• Usually come with standardized 16 ft to 20 ft roads, drainage lines, and electricity poles already installed.
• Plots are neatly divided into 4 to 7 Dhur sizes, making it easy to pick a budget-friendly option.
• Clear neighborhood layout and faster resale demand once houses begin going up.

Single Land Parcels:
• Often located inside established residential wards with existing neighbors, schools, and shops nearby.
• Better suited if you need a larger custom area (such as 15 Dhur to 2 Kattha) or commercial highway frontage.
• May require checking road setbacks or installing your own boundary wall.

If you want ready-made road infrastructure and clean plot choices, a verified plotting project is ideal. If you prefer an established neighborhood or larger custom dimensions, single land is the way to go.`,
    contentNp: `कैलालीमा जग्गा किन्न खोज्ने धेरै ग्राहकहरूले व्यवस्थित प्लटिङको जग्गा किन्ने कि व्यक्तिगत एकल जग्गा किन्ने भन्ने विषयमा परामर्श माग्ने गर्नुहुन्छ। तपाईंको बजेट र आवश्यकता अनुसार दुवै विकल्पका आ-आफ्नै फाइदा छन्।

व्यवस्थित प्लटिङ जग्गाका फाइदा:
• प्रायः १६ देखि २० फिटको फराकिलो बाटो, ढल निकास र बिजुलीको पोल पहिले नै जडान गरिएको हुन्छ।
• ४ देखि ७ धुर सम्मका स-साना र मिलेका प्लटहरू उपलब्ध हुने भएकाले बजेट अनुसार छान्न सजिलो हुन्छ।
• वरपर नयाँ घरहरू बन्न थालेपछि जग्गाको मूल्य छिटो बढ्ने गर्दछ।

एकल जग्गा (सिङ्गल ल्यान्ड) का फाइदा:
• पहिले नै बस्ती बसिसकेको टोल, विद्यालय र बजार नजिकै उपलब्ध हुने सम्भावना बढी हुन्छ।
• १५ धुरदेखि १–२ कठ्ठासम्मको ठूलो क्षेत्रफल वा राजमार्ग फ्रन्टेज चाहिने खरिदकर्ताका लागि उपयुक्त हुन्छ।
• आफ्नो आवश्यकता अनुसार घर र बगैंचाको डिजाइन गर्न पर्याप्त खुला ठाउँ मिल्छ।

तयारी पूर्वाधार र व्यवस्थित लेआउट चाहनुहुन्छ भने प्लटिङ उपयुक्त हुन्छ, र स्थापित टोल वा ठूलो क्षेत्रफल चाहनुहुन्छ भने एकल जग्गा रोज्नु उत्तम हुन्छ।`,
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-28',
  },
  {
    id: 6,
    title: 'Home Loan & Property Valuation Basics in Nepal',
    titleNp: 'नेपालमा घर जग्गा कर्जा र मूल्याङ्कन सम्बन्धी आधारभूत जानकारी',
    excerpt:
      'What banks look at when valuing land and houses: road access, setbacks, and income.',
    excerptNp:
      'बैंकले जग्गा र घरको मूल्याङ्कन गर्दा हेर्ने बाटो, सेटब्याक र कागजातहरू।',
    content: `If you plan to finance your land purchase or home construction through a commercial bank in Nepal, understanding how bank valuation works will help you choose an eligible property and avoid last-minute delays.

1. Minimum Road Width: Most banks require at least an 8 ft to 13 ft legal road on the official Napi Naksa (and even wider for commercial loans). Properties without a documented road on the trace map are usually rejected for financing.

2. Fair Market vs. Government Rate: Bank valuators calculate a weighted average of the government valuation (Malpot rate) and the local market rate, typically lending 50% to 70% of the assessed value depending on whether it is inside a municipality.

3. Required Documents for Valuation: Keep copies of the Lalpurja, latest Napi Naksa, Charkilla recommendation from the ward, updated Malpot tax receipt, and—if buying a house—the approved building blueprint (Naksa Pass) and completion certificate (Nirman Sampanna).

Checking these requirements before finalizing your purchase ensures a smooth and fast loan approval.`,
    contentNp: `यदि तपाईं नेपालका वाणिज्य बैंकमार्फत घर वा जग्गा कर्जा लिएर सम्पत्ति खरिद गर्ने योजनामा हुनुहुन्छ भने बैंकको मूल्याङ्कन प्रक्रिया बुझ्नु अत्यन्त उपयोगी हुन्छ।

१. न्यूनतम बाटोको मापदण्ड: प्रायः बैंकहरूले कर्जा स्वीकृतिका लागि नापी नक्सामा कम्तीमा ८ देखि १३ फिटको कानुनी बाटो भएको जग्गा खोज्दछन्। नक्सामा बाटो नदेखिएको जग्गामा बैंक कर्जा पाउन कठिन हुन्छ।

२. सरकारी र चलनचल्तीको मूल्याङ्कन: बैंकका मूल्याङ्कनकर्ता (भ्यालुएटर) ले मालपोतको सरकारी दर र स्थानीय बजार मूल्यको औसत निकालेर कुल मूल्याङ्कनको करिब ५०% देखि ७०% सम्म कर्जा प्रवाह गर्दछन्।

३. आवश्यक कागजातहरू: कर्जा र मूल्याङ्कन छिटो सम्पन्न गर्न लालपुर्जा, ताजा ट्रेस नक्सा, वडाको चारकिल्ला प्रमाणित, मालपोत तिरेको रसिद र घर भएको खण्डमा नक्सा पास तथा निर्माण सम्पन्न प्रमाणपत्र तयार राख्नुहोस्।

सम्पत्ति छनोट गर्दा नै यी बुँदामा ध्यान दिएमा बैंक कर्जा प्रक्रिया सहज र छिटो सम्पन्न हुन्छ।`,
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-12-30',
  },
];
