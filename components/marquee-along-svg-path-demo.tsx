import MarqueeAlongSvgPath from "@/components/ui/marquee-along-svg-path"

const path =
  "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5"

export default function MarqueeAlongSvgPathDemo() {
  return (
    <div className="w-dvw h-dvh bg-zinc-50 flex items-center justify-center">
      <MarqueeAlongSvgPath
        path={path}
        viewBox="0 0 996 330"
        baseVelocity={8}
        slowdownOnHover={true}
        draggable={true}
        repeat={2}
        dragSensitivity={0.1}
        className="w-full h-full scale-105"
        responsive
        grabCursor
      >
        {imgs.map((img, i) => (
          <div
            key={i}
            className="w-14 h-full hover:scale-150 duration-300 ease-in-out"
          >
            <img
              src={img.src}
              alt={`Example ${i}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </MarqueeAlongSvgPath>
    </div>
  )
}

const imgs = [
  {
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1546587348-d12660c30c50?w=200&h=200&fit=crop&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=200&h=200&fit=crop&q=80",
  },
]
