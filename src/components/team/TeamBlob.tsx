type TeamBlobProps = {
  name: string;
};

type BlobStyle = {
  path: string;
  fill: string;
  stroke?: string;
};

const BLOB_BY_NAME: Record<string, BlobStyle> = {
  Mihail: {
    path: "M 150 48 C 214 40 258 76 262 124 C 266 168 222 204 150 200 C 78 196 36 156 38 104 C 40 64 86 56 150 48 Z",
    fill: "#FFF1E1",
    stroke: "#282538",
  },
  Filip: {
    path: "M 148 44 C 218 38 266 82 262 128 C 258 172 210 206 148 198 C 82 190 34 152 40 100 C 46 58 88 50 148 44 Z",
    fill: "#00557D",
  },
  Ana: {
    path: "M 152 50 C 210 42 254 78 260 122 C 266 166 218 202 152 196 C 80 188 38 158 42 106 C 46 62 94 56 152 50 Z",
    fill: "#F59024",
  },
  Mario: {
    path: "M 146 46 C 212 40 260 74 264 120 C 268 164 224 204 146 200 C 76 194 32 154 36 102 C 40 60 82 52 146 46 Z",
    fill: "#282538",
  },
};

export function TeamBlob({ name }: TeamBlobProps) {
  const blob = BLOB_BY_NAME[name];
  if (!blob) return null;

  return (
    <div className="mb-4 flex aspect-square w-full items-center justify-center">
      <svg
        viewBox="0 0 300 220"
        className="h-auto w-[min(100%,11rem)]"
        aria-hidden
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={blob.path}
          fill={blob.fill}
          stroke={blob.stroke}
          strokeWidth={blob.stroke ? 2.5 : 0}
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">{name}</span>
    </div>
  );
}