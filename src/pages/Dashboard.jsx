import DashboardLayout from "../components/layout/DashboardLayout";
import Sidebar from "../components/layout/Sidebar";
import StatCard from "../components/dashboard/StatCard";
import SectionCard from "../components/dashboard/SectionCard";
import ProgressBar from "../components/dashboard/ProgressBar";
import styled from "styled-components";

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 30px;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
`;

export default function Dashboard() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <h1>Ringkasan Inventaris</h1>
      <p>Halo, admin@gmail.com! Kelola stok produk UMKM Anda.</p>

      <StatsGrid>
        <StatCard
          title="Total Produk"
          value="3"
          desc="Jenis barang di gudang"
        />
        <StatCard
          title="Stok Rendah"
          value="1"
          desc="Perlu segera dipesan ulang"
        />
        <StatCard title="Habis Stok" value="0" desc="Produk tidak tersedia" />
        <StatCard
          title="Nilai Inventaris"
          value="Rp 4.927.000"
          desc="Estimasi nilai aset"
        />
      </StatsGrid>

      <ContentGrid>
        <SectionCard
          title="Stok Menipis"
          subtitle="Produk yang hampir mencapai batas minimum stok."
        >
          Minyak Goreng 2L
          <ProgressBar percent={60} />
        </SectionCard>

        <SectionCard
          title="Aktivitas Cepat"
          subtitle="Tindakan yang sering dilakukan."
        >
          <div>Input Produk Baru</div>
          <div>Cek Stok Kritis</div>
          <div>Prediksi AI</div>
        </SectionCard>
      </ContentGrid>
    </DashboardLayout>
  );
}
