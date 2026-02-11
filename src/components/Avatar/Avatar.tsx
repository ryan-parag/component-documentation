import { Avatar as AvatarBase } from '@base-ui/react/avatar';

export function Avatar({ className, size, src }: { className?: string; size?: string; src?: string }) {

  const renderSize = (size: string) => {
    switch (size) {
      case "lg":
        return 'h-12 w-12';
        break;
      case "md":
        return 'h-10 w-10';
        break;
      case "sm":
        return 'h-8 w-8';
        break;
      default:
        return 'h-10 w-10';
        break;
    }
  }

  return (
    <AvatarBase.Root className={`inline-flex size-12 items-center justify-center overflow-hidden rounded-full bg-[var  (--color-data-gray-shade-1,#6D6D6D)] align-middle text-base font-medium text-brand-oc-black select-none ${renderSize(size)} ${className || ''}`}>
      <AvatarBase.Image
        src={src}
        width="48"
        height="48"
        className="size-full object-cover"
      />
      <AvatarBase.Fallback className="flex size-full items-center justify-center text-base bg-[var(--color-background-gray,#E6E6E6)] text-brand-oc-black">
        OC
      </AvatarBase.Fallback>
    </AvatarBase.Root>
  );
}
