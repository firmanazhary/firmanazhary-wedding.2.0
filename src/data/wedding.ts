export interface GuestWish {
  id: string;
  name: string;
  attendance: "hadir" | "ragu" | "tidak_hadir";
  guestsCount: number;
  message: string;
  createdAt: string;
}

export const WEDDING_DATA = {
  slug: "siddik-fathimah",
  displayTitle: "Fathimah & Zulaqarn",
  shortDate: "03.04.2027",
  isoDateTime: "2027-04-03T08:00:00+07:00",
  bride: {
    nickname: "Fathimah",
    fullName: "Fatimah Azzahri",
    parents: "Putri dari Bapak Syahri Azhar & Almh. Ibu Sundari",
    instagram: "",
    image: "/images/bride.png",
  },
  groom: {
    nickname: "Zulaqarn",
    fullName: "Zulaqarn Ash Shiddiqi",
    parents: "Putra dari Bapak Yusfrizal & Ibu Siti Fatimah",
    instagram: "",
    image: "/images/groom.png",
  },
  events: {
    dayDate: "Sabtu, 3 April 2027",
    akad: {
      title: "Akad Nikah",
      time: "Pukul 09.00 WIB s/d selesai",
    },
    resepsi: {
      title: "Resepsi",
      time: "Pukul 08.00 WIB s/d selesai",
    },
    venueName: "Gedung Bahagia Hall",
    address:
      "Jl. Pisang No. Lk. I, Mutiara, Kec. Kota Kisaran Timur, Kab. Asahan, Sumatera Utara 21221",
    mapsUrl:
      "https://www.google.com/maps/place/Bahagia+Hall,+Jl.+Pisang+No.LK+I,+Mutiara,+Kec.+Kota+Kisaran+Timur,+Kabupaten+Asahan,+Sumatera+Utara+21221/data=!4m2!3m1!1s0x30324d0004411a49:0x3001b2ec0da783b3!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjUwLjEYACCenQoqbSw5NDIwNzM5NCwxMDA4NDgxMDIsMTAwODI1MDI1LDEwMDgwNDk3NiwxMDA4Mjc5NzUsMTAwODM4MzU5LDEyMTgxNjQ2MSwxMDA4NTAzNjYsMTAwODQ1OTM4LDEwMDg0NzQ0NSwxMDA4NDc4NTlCAklE&skid=7886e30c-75ba-4283-be37-9d944c1021df&g_st=ac",
  },
  quote: {
    surah: "QS. Ar-Rum : 21",
    translation:
      "“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.”",
  },
  respects: {
    brideFamily: ["Bpk. Syahri Azhar (Salim)", "Almh. Ibu Sundari"],
    groomFamily: ["Bpk. Yusfrizal", "Ibu Siti Fatimah"],
  },
  turutMengundang: [
    { name: "Rahmayani / Suami", role: "Ibuk" },
    { name: "Zulbaiti / Suami", role: "Ibuk" },
    { name: "Alm. Syafnida / Suami", role: "Ibuk" },
    { name: "Denok Rahmi / Suami", role: "Bulek" },
    { name: "Karmila / Suami", role: "Bulek" },
    { name: "Kusrini / Suami", role: "Bulek" },
    { name: "Fitri / Suami", role: "Bude" },
    { name: "Slamet / Istri", role: "Pakde" },
    { name: "Dedek / Istri", role: "Palek" },
  ],
  turutMengundangNote: "Seluruh keluarga kedua mempelai",
  gifts: [
    {
      bank: "Bank Syariah Indonesia (BSI)",
      accountNumber: "7263541175",
      accountHolder: "Fatimah Azzahri",
    },
    {
      bank: "SeaBank",
      accountNumber: "901780212314",
      accountHolder: "Zulaqarn Ash Shidiqi",
    },
  ],
  audioSrc: "/audio/wedding-theme.wav",
};
