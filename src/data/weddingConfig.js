// Central wedding configuration — edit names, timings, or venue details here.

export const WEDDING_CONFIG = {
  couple: {
    bride: 'Sakshi',
    groom: 'Ikshit',
    monogram: 'S & I',
    displayNames: 'Sakshi & Ikshit',
    hashtag: '#SakshiWedsIkshit',
  },

  blessings: {
    invocation: '॥ श्री गणेशाय नमः ॥',
    om: 'ओउम्',
    shivaLine: 'बाबा विश्वनाथ एवं माँ गंगा के आशीर्वाद से',
    sanskritVerse: 'मंगलम् भगवान विष्णुः, मंगलम् गरुड़ध्वजः ।',
    sanskritSub: 'मंगलम् पुण्डरीकाक्षः, मंगलाय तनो हरिः ॥',
    closingChant: '॥ हर हर महादेव ॥',
  },

  invitationCard: {
    salutation: 'मान्यवर,',
    graceLine: 'परमपिता परमेश्वर की असीम अनुकम्पा से',
    hosts: 'श्रीमती पुष्पलता गंगल एवं श्री जगदीश प्रसाद गंगल',
    relationLabel: 'अपनी सुपौत्री',
    bride: {
      title: 'आयु. साक्षी',
      parents: '(सुपुत्री: श्रीमती सीमा गंगल एवं श्री अनिल कुमार गंगल)',
      residence: 'निवासी: पहासू, जिला-बुलन्दशहर - 203396',
    },
    groom: {
      title: 'चि. इक्षित गर्ग',
      parents: '(सुपुत्र: श्रीमती वंदना एवं श्री विपिन कुमार गर्ग)',
      grandparents: '(सुपौत्र: स्व. श्रीमती शान्ती देवी एवं स्व. श्री सत्यप्रकाश जी)',
    },
    unionConnector: 'के',
    unionTitle: 'दाम्पत्य-सूत्र-बन्धन',
    inviteLine1: 'की पुनीत बेला पर आपको सादर आमंत्रित करते हैं ।',
    inviteLine2: 'कृपया नवदम्पति को आशीर्वाद प्रदान कर अनुग्रहीत करें ।',
    darshanabhilashi: {
      heading: 'दर्शनाभिलाषी :',
      members: ['रिषभ, वैभव', 'ध्रुव गंगल'],
    },
    swagatotsuk: {
      heading: 'स्वागतोत्सुक :',
      members: [
        'कविता–राजीव सिंघल',
        'बिट्ठुल–अंकुर अग्रवाल',
        'गरिमा–डॉ. उमंग अग्रवाल',
      ],
    },
    vineet: {
      heading: 'विनीत :',
      members: [
        'हरीप्रकाश, संतोष कुमार',
        'अशोक कुमार, राकेशचन्द्र',
        'सुनील कुमार, सुशील कुमार',
        'अरविन्द कुमार, विनय गंगल',
        'कुलदीप गोयल',
        'एवं समस्त गंगल परिवार',
      ],
    },
  },

  families: {
    hostLine: 'The Gangal & Extended Families',
    inviteLead: 'Together with the blessings of our elders',
    inviteBody:
      'We joyfully invite you and your family to grace the auspicious wedding celebration of Sakshi & Ikshit as two souls unite in sacred vows beneath the timeless blessings of Lord Shiva & Maa Parvati.',
    signature: 'Made with ❤️ by Dhruv Gangal',
  },

  date: {
    isoStart: '2027-02-15T19:00:00+05:30',
    calendarStartUTC: '20270215T133000Z', // 7:00 PM IST
    calendarEndUTC: '20270215T183000Z',   // 12:00 AM IST
    weekday: 'Monday',
    shortDate: '15 Feb 2027',
    fullDate: '15 February 2027',
    displayCaps: '15 FEBRUARY 2027',
    dayAndDate: 'Monday, 15 February 2027',
  },

  venue: {
    name: 'Era The Wedding Palace',
    shortCity: 'Ghaziabad',
    addressLine1: 'Near Cosmos Corner, Siddharth Vihar',
    addressLine2: 'Ghaziabad, Uttar Pradesh 201009',
    fullAddress:
      'Era The Wedding Palace, Near Cosmos Corner, Siddharth Vihar, Ghaziabad, Uttar Pradesh 201009',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Era+The+Wedding+Palace+Siddharth+Vihar+Ghaziabad+Uttar+Pradesh+201009',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Era+The+Wedding+Palace,+Siddharth+Vihar,+Ghaziabad,+Uttar+Pradesh+201009&t=&z=15&ie=UTF8&iwloc=&output=embed',
    highlights: [
      { label: 'Landmark', value: 'Near Cosmos Corner, Siddharth Vihar' },
      { label: 'Connectivity', value: 'Direct access from NH-9 & Indirapuram' },
      { label: 'Nearest Station', value: 'Ghaziabad Junction (~6 km)' },
    ],
  },

  // Update individual event timings & venues whenever finalized
  events: [
    {
      id: 'lagan-likhai',
      hindi: 'लगन लिखाई',
      title: 'Lagan Likhai',
      date: 'Thursday, 11 Feb 2027',
      time: '11:00 AM onwards',
      venue: 'Pahasu, Bulandshahr',
      attire: 'Traditional festive wear',
      description:
        'An auspicious family ceremony marking the sacred beginning of the wedding celebrations, with blessings and traditional rituals.',
      icon: 'scroll',
      showDirections: false,
    },
    {
      id: 'sangeet',
      hindi: 'महिला संगीत',
      title: 'Mahila Sangeet',
      date: 'Saturday, 13 Feb 2027',
      time: '6:00 PM onwards',
      venue: 'Shiv Mandir Dharmshala, Pahasu',
      attire: 'Royal ethnic shimmer, silk & jewel tones',
      description:
        'An unforgettable evening of music, dance, glowing lanterns, and heartfelt toasts welcoming both families together.',
      icon: 'tabla',
      showDirections: false,
    },
    {
      id: 'haldi-mehendi',
      hindi: 'हल्दी एवं मेहंदी',
      title: 'Haldi & Mehendi',
      date: 'Sunday, 14 Feb 2027',
      time: '11:00 AM onwards',
      venue: 'Pahasu, Bulandshahr',
      attire: 'Marigold yellow, lime & festive pastels',
      description:
        'A sunlit day of sacred turmeric blessings, fragrant henna, folk songs, and joyful family laughter.',
      icon: 'marigold',
      showDirections: false,
    },
    {
      id: 'baraat',
      hindi: 'बारात स्वागत',
      title: 'Baraat Swagat & Milan',
      date: 'Monday, 15 Feb 2027',
      time: 'Evening Celebrations',
      venue: 'Era The Wedding Palace, Ghaziabad',
      attire: 'Banarasi silk, crimson, ivory & antique gold',
      description:
        'A grand royal procession greeted with rose petals, shehnai melodies, and the traditional warmth of milni.',
      icon: 'kalash',
      showDirections: true,
    },
    {
      id: 'pheras',
      hindi: 'शुभ विवाह एवं फेरे',
      title: 'Varmala, Shubh Pheras & Dinner',
      date: 'Monday, 15 Feb 2027',
      time: 'Main Ceremony · 7:00 PM onwards',
      venue: 'Era The Wedding Palace, Ghaziabad',
      attire: 'Traditional Indian formal — crimson, maroon & gold',
      description:
        'Beneath the sacred mandap, Sakshi & Ikshit exchange garlands and take the seven eternal vows of love and companionship, followed by a celebratory feast.',
      icon: 'agni',
      showDirections: true,
      featured: true,
    },
  ],
};
