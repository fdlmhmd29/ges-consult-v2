import type { Locale } from "@/i18n/config";

export type ServiceIconName =
  | "file-text"
  | "clipboard-check"
  | "tree-pine"
  | "building"
  | "droplets"
  | "factory"
  | "leaf";

export type ServiceCategory = "assessment" | "compliance" | "monitoring";

export interface ServiceProcessStep {
  step: number;
  title: string;
  desc: string;
}

export interface ServiceOffering {
  slug: string;
  icon: ServiceIconName;
  title: string;
  titleEn: string;
  label: Record<Locale, string>;
  navDescription: Record<Locale, string>;
  shortDescription: string;
  description: string;
  features: string[];
  category: ServiceCategory;
  benefits: string[];
  process: ServiceProcessStep[];
  duration: string;
  team: string;
  documents: string;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    slug: "amdal",
    icon: "file-text",
    title: "AMDAL",
    titleEn: "Pendampingan Persetujuan Lingkungan",
    label: {
      id: "AMDAL",
      en: "AMDAL",
      zh: "AMDAL",
      ko: "AMDAL",
      ja: "AMDAL",
    },
    navDescription: {
      id: "Pendampingan dokumen AMDAL",
      en: "AMDAL document assistance",
      zh: "AMDAL document assistance",
      ko: "AMDAL document assistance",
      ja: "AMDAL document assistance",
    },
    shortDescription:
      "Kami mendampingi penyusunan dokumen AMDAL dan proses penilaian sampai persetujuan lingkungan siap digunakan.",
    description:
      "Kami membantu menyiapkan KA-ANDAL, ANDAL, dan RKL-RPL, mengoordinasikan data teknis, serta mendampingi proses penilaian sampai persetujuan lingkungan siap digunakan.",
    features: [
      "Telaah kewajiban dan ruang lingkup AMDAL",
      "Survey, baseline, dan pengumpulan data",
      "Penyusunan KA-ANDAL, ANDAL, RKL-RPL",
      "Pendampingan rapat/komisi hingga persetujuan",
    ],
    category: "assessment",
    benefits: [
      "Dokumen disusun sesuai kebutuhan perizinan berusaha",
      "Data teknis dan lingkungan dirapikan sejak awal",
      "Proses penilaian didampingi oleh tim berpengalaman",
      "Risiko revisi dan keterlambatan dapat diminimalkan",
    ],
    process: [
      {
        step: 1,
        title: "Telaah Kewajiban",
        desc: "Menentukan ruang lingkup AMDAL dan data yang perlu disiapkan",
      },
      {
        step: 2,
        title: "Survey & Data",
        desc: "Mengumpulkan data teknis, rona awal, dan informasi pendukung",
      },
      {
        step: 3,
        title: "Penyusunan Dokumen",
        desc: "Menyusun KA-ANDAL, ANDAL, dan RKL-RPL",
      },
      {
        step: 4,
        title: "Review Mutu",
        desc: "Memeriksa konsistensi dokumen sebelum pengajuan",
      },
      {
        step: 5,
        title: "Pendampingan Sidang",
        desc: "Mendampingi pembahasan dengan tim penilai dan instansi terkait",
      },
      {
        step: 6,
        title: "Persetujuan",
        desc: "Menindaklanjuti revisi sampai persetujuan lingkungan terbit",
      },
    ],
    duration: "4-6 bulan",
    team: "5-8 tenaga ahli",
    documents: "KA-ANDAL, ANDAL, RKL-RPL",
  },
  {
    slug: "ukl-upl",
    icon: "clipboard-check",
    title: "UKL-UPL",
    titleEn: "Penyusunan dan Pengajuan UKL-UPL",
    label: {
      id: "UKL-UPL",
      en: "UKL-UPL",
      zh: "UKL-UPL",
      ko: "UKL-UPL",
      ja: "UKL-UPL",
    },
    navDescription: {
      id: "Formulir dan pengajuan UKL-UPL",
      en: "UKL-UPL forms and submission",
      zh: "UKL-UPL forms and submission",
      ko: "UKL-UPL forms and submission",
      ja: "UKL-UPL forms and submission",
    },
    shortDescription:
      "Kami menyusun formulir UKL-UPL, melengkapi data pendukung, dan mendampingi pengajuan melalui OSS-RBA.",
    description:
      "Kami menyusun formulir UKL-UPL berbasis kondisi lapangan, melengkapi kebutuhan OSS-RBA, dan mendampingi pengajuan hingga dokumen disetujui.",
    features: [
      "Penentuan kewajiban UKL-UPL",
      "Survey dan kompilasi data teknis",
      "Penyusunan formulir UKL-UPL",
      "Pendampingan OSS-RBA dan instansi terkait",
    ],
    category: "compliance",
    benefits: [
      "Kebutuhan dokumen usaha dipetakan sejak awal",
      "Formulir disusun sesuai format dan data lapangan",
      "Pengajuan lebih terarah melalui OSS-RBA",
      "Klien dibantu merespons catatan instansi",
    ],
    process: [
      {
        step: 1,
        title: "Screening Kegiatan",
        desc: "Memastikan jenis dokumen lingkungan yang dibutuhkan",
      },
      {
        step: 2,
        title: "Survey Lokasi",
        desc: "Mengumpulkan data kegiatan dan kondisi lingkungan sekitar",
      },
      {
        step: 3,
        title: "Penyusunan Formulir",
        desc: "Menyusun UKL-UPL sesuai format dan kebutuhan sistem",
      },
      {
        step: 4,
        title: "Review Internal",
        desc: "Memastikan kelengkapan dokumen sebelum diajukan",
      },
      {
        step: 5,
        title: "Pengajuan",
        desc: "Mendampingi submission dan komunikasi dengan instansi",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Menindaklanjuti revisi sampai dokumen disetujui",
      },
    ],
    duration: "2-3 bulan",
    team: "3-5 tenaga ahli",
    documents: "Formulir UKL-UPL",
  },
  {
    slug: "delh-dplh",
    icon: "tree-pine",
    title: "DELH/DPLH",
    titleEn: "Penataan Dokumen Lingkungan Eksisting",
    label: {
      id: "DELH/DPLH",
      en: "DELH/DPLH",
      zh: "DELH/DPLH",
      ko: "DELH/DPLH",
      ja: "DELH/DPLH",
    },
    navDescription: {
      id: "Legalitas lingkungan usaha berjalan",
      en: "Compliance for existing operations",
      zh: "Compliance for existing operations",
      ko: "Compliance for existing operations",
      ja: "Compliance for existing operations",
    },
    shortDescription:
      "Kami membantu usaha yang sudah berjalan menata kepatuhan lingkungan melalui audit, penyusunan DELH/DPLH, dan pendampingan verifikasi.",
    description:
      "Kami membantu usaha yang sudah berjalan menata kepatuhan lingkungannya melalui audit eksisting, penyusunan DELH/DPLH, dan pendampingan verifikasi instansi.",
    features: [
      "Audit kepatuhan kondisi eksisting",
      "Identifikasi gap dokumen lingkungan",
      "Penyusunan DELH/DPLH",
      "Pendampingan evaluasi dan perbaikan",
    ],
    category: "compliance",
    benefits: [
      "Kondisi usaha berjalan dipetakan secara objektif",
      "Gap kepatuhan lingkungan menjadi jelas",
      "Rencana perbaikan disusun realistis untuk operasional",
      "Proses evaluasi instansi didampingi sampai final",
    ],
    process: [
      {
        step: 1,
        title: "Audit Eksisting",
        desc: "Menilai kegiatan, fasilitas, dan dokumen yang sudah ada",
      },
      {
        step: 2,
        title: "Identifikasi Gap",
        desc: "Mencatat ketidaksesuaian dan kebutuhan perbaikan",
      },
      {
        step: 3,
        title: "Rencana Perbaikan",
        desc: "Menyusun program pengelolaan dan pemantauan",
      },
      {
        step: 4,
        title: "Penyusunan Dokumen",
        desc: "Menyusun DELH atau DPLH sesuai kondisi usaha",
      },
      {
        step: 5,
        title: "Verifikasi",
        desc: "Mendampingi pembahasan dengan instansi berwenang",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Melengkapi revisi dan dokumen pendukung",
      },
    ],
    duration: "2-4 bulan",
    team: "3-5 tenaga ahli",
    documents: "DELH atau DPLH",
  },
  {
    slug: "rkl-rpl-rinci",
    icon: "building",
    title: "RKL-RPL Rinci",
    titleEn: "Dokumen Rinci untuk Tenant Kawasan Industri",
    label: {
      id: "RKL-RPL Rinci",
      en: "Detailed RKL-RPL",
      zh: "Detailed RKL-RPL",
      ko: "Detailed RKL-RPL",
      ja: "Detailed RKL-RPL",
    },
    navDescription: {
      id: "RKL-RPL rinci untuk tenant industri",
      en: "Detailed RKL-RPL for industrial tenants",
      zh: "Detailed RKL-RPL for industrial tenants",
      ko: "Detailed RKL-RPL for industrial tenants",
      ja: "Detailed RKL-RPL for industrial tenants",
    },
    shortDescription:
      "Kami menyusun RKL-RPL Rinci untuk tenant atau kegiatan di kawasan industri agar sesuai persetujuan kawasan dan kebutuhan operasional.",
    description:
      "Kami menyusun rencana pengelolaan dan pemantauan lingkungan yang rinci untuk tenant/kegiatan di kawasan industri agar sesuai persetujuan kawasan dan kebutuhan operasional.",
    features: [
      "Koordinasi persyaratan kawasan industri",
      "Survey aktivitas tenant dan sumber dampak",
      "Penyusunan matriks RKL-RPL rinci",
      "Pendampingan review pengelola kawasan/instansi",
    ],
    category: "monitoring",
    benefits: [
      "Kewajiban tenant selaras dengan dokumen lingkungan kawasan",
      "Program pengelolaan dibuat spesifik untuk aktivitas usaha",
      "Dokumen lebih siap untuk review pengelola kawasan",
      "Kebutuhan pemantauan operasional menjadi lebih praktis",
    ],
    process: [
      {
        step: 1,
        title: "Telaah Kawasan",
        desc: "Mengkaji persetujuan lingkungan dan ketentuan kawasan industri",
      },
      {
        step: 2,
        title: "Survey Tenant",
        desc: "Mengidentifikasi aktivitas, utilitas, dan potensi dampak",
      },
      {
        step: 3,
        title: "Matriks RKL-RPL",
        desc: "Menyusun program pengelolaan dan pemantauan yang rinci",
      },
      {
        step: 4,
        title: "Koordinasi",
        desc: "Menyelaraskan dokumen dengan pengelola kawasan",
      },
      {
        step: 5,
        title: "Review",
        desc: "Mendampingi koreksi dari kawasan atau instansi terkait",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Melengkapi dokumen akhir untuk kebutuhan operasional",
      },
    ],
    duration: "1-2 bulan",
    team: "2-4 tenaga ahli",
    documents: "Dokumen RKL-RPL Rinci",
  },
  {
    slug: "rintek-limbah-b3",
    icon: "droplets",
    title: "RINTEK Limbah B3",
    titleEn: "Rincian Teknis Penyimpanan Limbah B3",
    label: {
      id: "RINTEK Limbah B3",
      en: "B3 Waste RINTEK",
      zh: "B3 Waste RINTEK",
      ko: "B3 Waste RINTEK",
      ja: "B3 Waste RINTEK",
    },
    navDescription: {
      id: "TPS dan pengelolaan Limbah B3",
      en: "B3 waste storage and management",
      zh: "B3 waste storage and management",
      ko: "B3 waste storage and management",
      ja: "B3 waste storage and management",
    },
    shortDescription:
      "Kami menyiapkan RINTEK Limbah B3, mulai dari identifikasi limbah, desain TPS, SOP, sampai dokumen pendukung persetujuan.",
    description:
      "Kami menyiapkan rincian teknis TPS Limbah B3, termasuk identifikasi limbah, desain fasilitas, SOP, dan dokumen pendukung persetujuan lingkungan.",
    features: [
      "Identifikasi jenis dan volume limbah B3",
      "Perancangan TPS Limbah B3",
      "Penyusunan SOP dan layout teknis",
      "Pendampingan persetujuan teknis",
    ],
    category: "compliance",
    benefits: [
      "Kebutuhan fasilitas TPS B3 dihitung sesuai aktivitas usaha",
      "Alur penyimpanan dan penanganan limbah menjadi lebih tertib",
      "Dokumen teknis siap untuk proses persetujuan lingkungan",
      "Risiko ketidaksesuaian pengelolaan Limbah B3 berkurang",
    ],
    process: [
      {
        step: 1,
        title: "Inventarisasi Limbah",
        desc: "Mengidentifikasi jenis, karakteristik, dan volume Limbah B3",
      },
      {
        step: 2,
        title: "Telaah Fasilitas",
        desc: "Menilai kondisi TPS atau kebutuhan desain fasilitas baru",
      },
      {
        step: 3,
        title: "Desain Teknis",
        desc: "Menyusun layout, kapasitas, dan standar teknis TPS",
      },
      {
        step: 4,
        title: "SOP & Dokumen",
        desc: "Menyiapkan SOP, matriks, dan lampiran pendukung",
      },
      {
        step: 5,
        title: "Pengajuan",
        desc: "Mendampingi proses persetujuan teknis",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Menindaklanjuti catatan evaluasi sampai dokumen siap digunakan",
      },
    ],
    duration: "1-3 bulan",
    team: "2-4 tenaga ahli",
    documents: "RINTEK TPS Limbah B3, SOP, layout teknis",
  },
  {
    slug: "pertek-emisi",
    icon: "factory",
    title: "PERTEK Emisi",
    titleEn: "Persetujuan Teknis Baku Mutu Emisi",
    label: {
      id: "PERTEK Emisi",
      en: "Emission PERTEK",
      zh: "Emission PERTEK",
      ko: "Emission PERTEK",
      ja: "Emission PERTEK",
    },
    navDescription: {
      id: "Pemenuhan baku mutu emisi",
      en: "Emission standard compliance",
      zh: "Emission standard compliance",
      ko: "Emission standard compliance",
      ja: "Emission standard compliance",
    },
    shortDescription:
      "Kami membantu inventarisasi sumber emisi, penyusunan dokumen teknis, dan pengajuan PERTEK emisi.",
    description:
      "Kami membantu inventarisasi sumber emisi, perhitungan teknis, pemenuhan baku mutu, dan pengajuan PERTEK emisi untuk cerobong, boiler, genset, atau proses produksi.",
    features: [
      "Inventarisasi sumber emisi",
      "Perhitungan dan pemodelan teknis",
      "Penyusunan dokumen PERTEK emisi",
      "Pendampingan evaluasi instansi",
    ],
    category: "compliance",
    benefits: [
      "Sumber emisi dan parameter pemantauan terdata jelas",
      "Dokumen teknis disusun sesuai persyaratan baku mutu",
      "Klien dibantu menyiapkan data uji dan lampiran pendukung",
      "Proses evaluasi instansi menjadi lebih terarah",
    ],
    process: [
      {
        step: 1,
        title: "Inventarisasi",
        desc: "Mengidentifikasi cerobong, boiler, genset, atau sumber emisi lain",
      },
      {
        step: 2,
        title: "Data Teknis",
        desc: "Mengumpulkan data proses, bahan bakar, dan hasil pengukuran",
      },
      {
        step: 3,
        title: "Analisis Baku Mutu",
        desc: "Mengevaluasi parameter emisi dan kewajiban pemantauan",
      },
      {
        step: 4,
        title: "Penyusunan PERTEK",
        desc: "Menyusun dokumen teknis dan lampiran pengajuan",
      },
      {
        step: 5,
        title: "Pendampingan",
        desc: "Mendampingi evaluasi dan komunikasi dengan instansi",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Menutup catatan revisi sampai dokumen siap digunakan",
      },
    ],
    duration: "1-3 bulan",
    team: "2-4 tenaga ahli",
    documents: "Dokumen PERTEK Emisi",
  },
  {
    slug: "pertek-air-limbah",
    icon: "droplets",
    title: "PERTEK Air Limbah",
    titleEn: "Persetujuan Teknis Baku Mutu Air Limbah",
    label: {
      id: "PERTEK Air Limbah",
      en: "Wastewater PERTEK",
      zh: "Wastewater PERTEK",
      ko: "Wastewater PERTEK",
      ja: "Wastewater PERTEK",
    },
    navDescription: {
      id: "IPAL dan baku mutu air limbah",
      en: "WWTP and wastewater compliance",
      zh: "WWTP and wastewater compliance",
      ko: "WWTP and wastewater compliance",
      ja: "WWTP and wastewater compliance",
    },
    shortDescription:
      "Kami mendampingi perencanaan teknis IPAL, pemenuhan BMAL, dan pengajuan PERTEK air limbah.",
    description:
      "Kami mendampingi perencanaan teknis IPAL, perhitungan beban pencemar, pemenuhan BMAL, dan pengajuan PERTEK air limbah sampai dokumen siap diajukan.",
    features: [
      "Kajian debit dan karakteristik air limbah",
      "Desain teknis IPAL dan neraca air",
      "Penyusunan dokumen PERTEK air limbah",
      "Pendampingan pengajuan dan revisi",
    ],
    category: "compliance",
    benefits: [
      "Kebutuhan IPAL dan titik penaatan dipetakan dengan jelas",
      "Perhitungan debit dan beban pencemar tersusun rapi",
      "Dokumen teknis mendukung pemenuhan baku mutu air limbah",
      "Pengajuan dan revisi didampingi sampai siap digunakan",
    ],
    process: [
      {
        step: 1,
        title: "Telaah Air Limbah",
        desc: "Mengidentifikasi sumber, debit, dan karakteristik air limbah",
      },
      {
        step: 2,
        title: "Kajian IPAL",
        desc: "Menilai sistem pengolahan eksisting atau rencana IPAL baru",
      },
      {
        step: 3,
        title: "Perhitungan Teknis",
        desc: "Menyusun neraca air, beban pencemar, dan titik penaatan",
      },
      {
        step: 4,
        title: "Penyusunan PERTEK",
        desc: "Menyiapkan dokumen teknis dan lampiran pengajuan",
      },
      {
        step: 5,
        title: "Pendampingan",
        desc: "Mendampingi evaluasi dokumen oleh instansi terkait",
      },
      {
        step: 6,
        title: "Finalisasi",
        desc: "Melengkapi catatan revisi sampai dokumen siap digunakan",
      },
    ],
    duration: "1-3 bulan",
    team: "2-4 tenaga ahli",
    documents: "Dokumen PERTEK Air Limbah",
  },
];

export const serviceOptions = serviceOfferings.map((service) => ({
  value: service.slug,
  label: service.title,
}));

export const serviceNames = serviceOfferings.map((service) => service.title);

export function getServiceOffering(slug: string) {
  return serviceOfferings.find((service) => service.slug === slug);
}
