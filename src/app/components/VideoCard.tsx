import YouTube, { YouTubeProps } from 'react-youtube';

interface VideoCardProps {
  videoId: string;
  padding: string;
  title: string;
  onPlay?: () => void;
  onPause?: () => void;
}

export function VideoCard({ videoId, padding, title, onPlay, onPause }: VideoCardProps) {
  const opts: YouTubeProps['opts'] = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      modestbranding: 1,
      rel: 0,
      controls: 1,
    },
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border border-zinc-800 group cursor-pointer shadow-lg hover:shadow-[#CCFF00]/10 hover:border-[#CCFF00]/30 transition-all duration-300 bg-black">
       <div style={{ paddingTop: padding, position: 'relative' }}>
         <YouTube 
           videoId={videoId}
           className="absolute top-0 left-0 w-full h-full"
           iframeClassName="w-full h-full absolute top-0 left-0"
           opts={opts}
           onPlay={onPlay}
           onPause={onPause}
           onEnd={onPause}
           title={title}
         />
       </div>
    </div>
  );
}
