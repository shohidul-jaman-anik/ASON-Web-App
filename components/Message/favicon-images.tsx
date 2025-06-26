import { useState } from "react";
import Image from "next/image";
import { extractDomain } from "@/utils/extractDomain";

const FaviconImages = ({ url }: { url: string }) => {
    const [faviconSrc, setFaviconSrc] = useState(
      `https://www.google.com/s2/favicons?domain=${url}`
    );
  
    return (
      <Image
        // className="rounded-full"
        src={faviconSrc}
        width={15}
        height={10}
        alt={`${extractDomain(url)} icon`}
        onError={() => setFaviconSrc("/website.png")} // Fallback icon
        style={{ objectFit: "contain" }}
      />
    );
};

export default FaviconImages;