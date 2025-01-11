import { User } from "@nextui-org/react";
import Link from "next/link";
import React, { FC } from "react";
import thumbnail from "../../public/images/example-thumbnail.png";
import Image from "next/image";

interface DataModel {
  isVertical?: boolean;
}

const VideoCard: FC<DataModel> = ({ isVertical }) => {
  return (
    <Link href={"/video/123"} className="flex flex-col gap-3">
      <div
        aria-checked={isVertical}
        className="aspect-video aria-checked:aspect-[9/12] bg-default-50 relative rounded-2xl overflow-hidden"
      >
        {/* <Video
          src={"/video/home-developer.mp4"}
          poster={thumbnail.src} 
          className="w-full h-full object-cover"
        /> */}
        <Image
          src={thumbnail}
          alt="thumbnail"
          className="w-full h-full object-cover"
          width={400}
          height={300}
        />
      </div>
      <User
        name="Artificial search on network is taking over the internet"
        description="The Wide Side"
        className="justify-start items-start gap-3"
        classNames={{ name: "font-medium", wrapper: "gap-1" }}
        avatarProps={{
          size: "sm",
          radius: "md",
          className: "min-w-[36px] h-[36x]",
          src: "https://avatars.githubusercontent.com/u/30373425?v=4",
        }}
      />
    </Link>
  );
};

export default VideoCard;
