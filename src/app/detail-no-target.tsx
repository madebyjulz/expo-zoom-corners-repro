import { DetailContent } from "../components/DetailContent";

// Same screen, but without <Link.AppleZoomTarget>: the whole screen zooms from the source.
export default function DetailNoTargetScreen() {
  return <DetailContent withTarget={false} />;
}
