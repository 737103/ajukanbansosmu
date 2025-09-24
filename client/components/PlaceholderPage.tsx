import { Link } from "react-router-dom";

export default function PlaceholderPage({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <h1 className="text-2xl font-bold mb-2">{title}</h1>
      {desc && <p className="text-muted-foreground mb-6">{desc}</p>}
      <div className="rounded-xl border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          Halaman ini masih kosong. Minta saya untuk mengisi konten dan fungsionalitas lengkapnya.
        </p>
      </div>
      <div className="mt-6 text-sm">
        <Link to="/" className="text-primary underline">Kembali ke beranda</Link>
      </div>
    </div>
  );
}
