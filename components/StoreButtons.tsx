import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export function StoreButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`store-row ${compact ? "store-row-compact" : ""}`}>
      <a className="store-button" href={site.playUrl} target="_blank" rel="noreferrer" aria-label="Get My Money Ledger on Google Play">
        <Image className="store-icon play-icon" src="/assets/store/google-play.webp" width={34} height={38} alt="Google Play icon" />
        <span className="store-copy"><small>GET IT ON</small><strong>Google Play</strong></span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      {site.appStoreUrl ? (
        <a className="store-button" href={site.appStoreUrl} target="_blank" rel="noreferrer" aria-label="Download My Money Ledger on the App Store">
          <Image className="store-icon appstore-icon" src="/assets/store/app-store.webp" width={38} height={38} alt="App Store icon" />
          <span className="store-copy"><small>DOWNLOAD ON THE</small><strong>App Store</strong></span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : (
        <div className="store-button store-button-disabled" aria-disabled="true" title="App Store release coming soon">
          <Image className="store-icon appstore-icon" src="/assets/store/app-store.webp" width={38} height={38} alt="App Store icon" />
          <span className="store-copy"><small>COMING SOON ON THE</small><strong>App Store</strong></span>
        </div>
      )}
    </div>
  );
}
