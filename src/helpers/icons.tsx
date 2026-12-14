import type { SvgProps } from '@/types/global-types';

/*

  NOTE: Weather Icons

*/
export const CloudSunIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <g fill="none">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M4.86 19.16c-.91 0-1.8-.4-2.4-1.07a3.7 3.7 0 0 1-.97-2.49a3.47 3.47 0 0 1 3.37-3.56c1.1 0 2.08.56 2.7 1.43m7.47 5.69H4.73"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M5.26 12.04a4.06 4.06 0 0 1 7.46-.94c.66 1.16.64 2.33.48 3.1"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M13.32 12.74a2.8 2.8 0 0 1 2.69.09a3.4 3.4 0 0 1 1.25 4.66c-.56.97-1.32 1.56-2.1 1.66"
        />
        <path
          fill="currentColor"
          d="M15.87 13.04c-1.62-.88-3.1-.38-3.28-2.34s.63-3.04 2.59-3.22a3.56 3.56 0 0 1 3.88 3.22c.18 1.96-1.32 3.18-3.19 2.34"
          opacity=".2"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17.69 13.85a3.56 3.56 0 1 0-5.5-4.1m9.55 2.23h.82M13.6 4.95V4.1m6.1 2.22l.65-.76"
        />
      </g>
    </svg>
  );
};

export const CloudSunRainIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <g fill="none">
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M7.55 12.65a3.3 3.3 0 0 0-2.69-1.42a3.47 3.47 0 0 0-3.37 3.56c0 .97.37 1.85.97 2.49q.54.57 1.27.86"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M5.26 11.23a4.06 4.06 0 0 1 7.46-.94c.66 1.15.64 2.32.48 3.1"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M13.32 11.92a2.8 2.8 0 0 1 2.69.1a3.4 3.4 0 0 1 1.25 4.66a4 4 0 0 1-1.25 1.35m-8.69 1.43v-2.57m3.03 1.49v-2.57m2.63 4.41v-2.57"
        />
        <path
          fill="currentColor"
          d="M15.93 12.26c-1.58-.85-3.03-.37-3.2-2.29c-.18-1.91.61-2.97 2.53-3.14a3.5 3.5 0 0 1 3.79 3.14c.17 1.92-1.3 3.11-3.12 2.3"
          opacity=".2"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17.7 13.05a3.48 3.48 0 1 0-5.37-4.01m9.34 2.19h.8m-8.75-6.88v-.81m5.95 2.16l.64-.75"
        />
      </g>
    </svg>
  );
};

export const CloudIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M5.034 11.117A4.002 4.002 0 0 0 6 19h11a5 5 0 1 0-1.17-9.862L14.5 9.5" />
        <path d="M15.83 9.138a5.5 5.5 0 0 0-10.796 1.98S5.187 12 5.5 12.5" />
      </g>
    </svg>
  );
};

export const SunIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
        <path d="M12 3V2m0 20v-1m9-9h1M2 12h1m15.5-6.5L20 4M4 20l1.5-1.5M4 4l1.5 1.5m13 13L20 20" />
        <circle cx="12" cy="12" r="4" />
      </g>
    </svg>
  );
};

export const RainIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32" {...props}>
      <path d="M0 0h32v32H0z" fill="none" />
      <path
        fill="currentColor"
        d="M23.5 22h-15A6.5 6.5 0 0 1 7.2 9.14a9 9 0 0 1 17.6 0A6.5 6.5 0 0 1 23.5 22M16 4a7 7 0 0 0-6.94 6.14L9 11h-.86a4.5 4.5 0 0 0 .36 9h15a4.5 4.5 0 0 0 .36-9H23l-.1-.82A7 7 0 0 0 16 4m-2 26a.93.93 0 0 1-.45-.11a1 1 0 0 1-.44-1.34l2-4a1 1 0 1 1 1.78.9l-2 4A1 1 0 0 1 14 30m6 0a.93.93 0 0 1-.45-.11a1 1 0 0 1-.44-1.34l2-4a1 1 0 1 1 1.78.9l-2 4A1 1 0 0 1 20 30M8 30a.93.93 0 0 1-.45-.11a1 1 0 0 1-.44-1.34l2-4a1 1 0 1 1 1.78.9l-2 4A1 1 0 0 1 8 30"
      />
    </svg>
  );
};

export const CloudFogIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <g fill="none">
        <path
          fill="currentColor"
          d="m1.62 12.94l3.84 3.8H19.1l2.96-2.15v-4.28l-3.3-2.35l-1.73 1.21l-.93-3.5l-3.95-2.27l-3.3 1.42l-1.66 3.14l-3.85 1.21z"
          opacity=".2"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M10.57 18.72h5.57m-7.9-3.74h5.57M6.97 7.55a5.09 5.09 0 0 1 9.33-1.18c.84 1.44.8 2.9.61 3.88M5.16 16.38a3.6 3.6 0 0 1-2.15-1.16a4.27 4.27 0 0 1 3.06-7.27c1.4 0 2.64.67 3.42 1.71"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17.05 8.41a3.6 3.6 0 0 1 3.38.12a4.3 4.3 0 0 1 1.56 5.84c-.7 1.21-1.65 1.95-2.63 2.08"
        />
      </g>
    </svg>
  );
};

export const CloudSnowIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 15a4 4 0 1 1 0-8c2-6 11-5 11 2a3 3 0 0 1 0 6Zm1 3h.01M12 18h.01M16 18h.01M10 21h.01M14 21h.01"
      />
    </svg>
  );
};

export const CloudLightningIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path fill="currentColor" d="m10 13l-1 5h2v4l3.975-6H13l1-3z" />
      <path
        fill="currentColor"
        d="M18.944 10.112C18.507 6.67 15.56 4 12 4C9.244 4 6.85 5.611 5.757 8.15C3.609 8.792 2 10.819 2 13c0 2.757 2.243 5 5 5v-2c-1.654 0-3-1.346-3-3c0-1.403 1.199-2.756 2.673-3.015l.581-.103l.192-.559C8.149 7.273 9.895 6 12 6c2.757 0 5 2.243 5 5v1h1c1.103 0 2 .897 2 2s-.897 2-2 2h-1v2h1c2.206 0 4-1.794 4-4a4.01 4.01 0 0 0-3.056-3.888"
      />
    </svg>
  );
};

export const CloudHailIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M17.478 9h.022a4.5 4.5 0 0 1 2.5 8.242M17.478 9q.021-.247.022-.5a5.5 5.5 0 0 0-10.98-.477M17.478 9a5.5 5.5 0 0 1-.185 1M6.52 8.023A5 5 0 0 0 4 17m2.52-8.977Q6.757 8 7 8c.711 0 1.388.148 2 .416M16 14v2m-8-2v2m8 4h.01M8 20h.01M12 16v2m0 4h.01"
      />
    </svg>
  );
};

/*

  NOTE: Global Icons

*/

export const SearchIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
        d="m21 21l-4.486-4.494M19 10.5a8.5 8.5 0 1 1-17 0a8.5 8.5 0 0 1 17 0Z"
      />
    </svg>
  );
};

export const ReloadIcon = (props: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 1024 1024"
      {...props}
    >
      <path d="M0 0h1024v1024H0z" fill="none" />
      <path
        fill="currentColor"
        d="m909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92C290 92 102.3 279.5 102 511.5C101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1c1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9c-17.3 41-42.1 77.8-73.7 109.4A344.8 344.8 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27c-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.2 342.2 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4s68.4-56.4 109.3-73.8c42.3-17.9 87.4-27 133.8-27c46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2"
      />
    </svg>
  );
};

export const CloseIcon = (props: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 1024 1024"
      {...props}
    >
      <path d="M0 0h1024v1024H0z" fill="none" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M799.855 166.312c.023.007.043.018.084.059l57.69 57.69c.041.041.052.06.059.084a.1.1 0 0 1 0 .069c-.007.023-.018.042-.059.083L569.926 512l287.703 287.703c.041.04.052.06.059.083a.12.12 0 0 1 0 .07c-.007.022-.018.042-.059.083l-57.69 57.69c-.041.041-.06.052-.084.059a.1.1 0 0 1-.069 0c-.023-.007-.042-.018-.083-.059L512 569.926L224.297 857.629c-.04.041-.06.052-.083.059a.12.12 0 0 1-.07 0c-.022-.007-.042-.018-.083-.059l-57.69-57.69c-.041-.041-.052-.06-.059-.084a.1.1 0 0 1 0-.069c.007-.023.018-.042.059-.083L454.073 512L166.371 224.297c-.041-.04-.052-.06-.059-.083a.12.12 0 0 1 0-.07c.007-.022.018-.042.059-.083l57.69-57.69c.041-.041.06-.052.084-.059a.1.1 0 0 1 .069 0c.023.007.042.018.083.059L512 454.073l287.703-287.702c.04-.041.06-.052.083-.059a.12.12 0 0 1 .07 0Z"
      />
    </svg>
  );
};

export const BookmarksIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" {...props}>
      <path d="M0 0h16v16H0z" fill="none" />
      <g fill="currentColor">
        <path d="M2 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v11.5a.5.5 0 0 1-.777.416L7 13.101l-4.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v10.566l3.723-2.482a.5.5 0 0 1 .554 0L11 14.566V4a1 1 0 0 0-1-1z" />
        <path d="M4.268 1H12a1 1 0 0 1 1 1v11.768l.223.148A.5.5 0 0 0 14 13.5V2a2 2 0 0 0-2-2H6a2 2 0 0 0-1.732 1" />
      </g>
    </svg>
  );
};

export const BookmarkAddIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32" {...props}>
      <path d="M0 0h32v32H0z" fill="none" />
      <path
        fill="currentColor"
        d="M24 16v10.752l-7.096-3.59l-.904-.457l-.9.456L8 26.748V4h10V2H8a2 2 0 0 0-2 2v26l10-5.054L26 30V16Z"
      />
      <path fill="currentColor" d="M26 6V2h-2v4h-4v2h4v4h2V8h4V6z" />
    </svg>
  );
};

export const NoLocationIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" {...props}>
      <path d="M0 0h16v16H0z" fill="none" />
      <path
        fill="currentColor"
        d="M1.146 1.146a.5.5 0 0 1 .708 0l13 13a.5.5 0 1 1-.707.707L11.493 12.2c-.81.949-1.67 1.77-2.334 2.358a1.74 1.74 0 0 1-2.318 0C5.097 13.016 2 9.874 2 7c0-1.22.365-2.355.991-3.302L1.146 1.854a.5.5 0 0 1 0-.708m2.569 3.276A5 5 0 0 0 3 7c0 1.108.614 2.395 1.57 3.683c.933 1.258 2.087 2.377 2.934 3.126c.29.256.702.256.992 0a23 23 0 0 0 2.288-2.318L8.487 9.194Q8.251 9.25 8 9.25a2.25 2.25 0 0 1-2.196-2.74zM8 1a6 6 0 0 1 6 6c0 1.195-.538 2.436-1.29 3.59l-.725-.726C12.615 8.856 13 7.874 13 7a5 5 0 0 0-7.93-4.052l-.715-.714A5.97 5.97 0 0 1 8 1m0 3.75a2.25 2.25 0 0 1 2.048 3.177l-.805-.805q.007-.06.007-.122a1.25 1.25 0 0 0-1.373-1.244l-.805-.805A2.2 2.2 0 0 1 8 4.75"
      />
    </svg>
  );
};

export const NoCloudIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 19H6a5 5 0 0 1-.332-9.99a7 7 0 0 1 1.333-1.909M19 19L5 5m14 14l2 2M10 5.29A7.002 7.002 0 0 1 18.93 11H19a3.999 3.999 0 0 1 3.122 6.5"
      />
    </svg>
  );
};

export const ExclamationIcon = (props: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 1024 1024"
      {...props}
    >
      <path d="M0 0h1024v1024H0z" fill="none" />
      <path
        fill="currentColor"
        d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448s448-200.6 448-448S759.4 64 512 64m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372s372 166.6 372 372s-166.6 372-372 372"
      />
      <path
        fill="currentColor"
        d="M464 688a48 48 0 1 0 96 0a48 48 0 1 0-96 0m24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8"
      />
    </svg>
  );
};

export const BugIcon = (props: SvgProps) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>
      <path d="M0 0h24v24H0z" fill="none" />
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5a7 7 0 0 1-7 7v0a7 7 0 0 1-7-7zm3-3v-.425c0-.981.384-1.96 1.326-2.238c1.525-.45 3.823-.45 5.348 0C15.616 3.615 16 4.594 16 5.575V6m2.5 1.5L22 4M5.5 7.5L2 4m4 14l-4 3m3-9H1.5m21 0H19m-1 6l4 3m-10-8v8"
      />
    </svg>
  );
};

export const WarningIcon = (props: SvgProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 1024 1024"
      {...props}
    >
      <path d="M0 0h1024v1024H0z" fill="none" />
      <path
        fill="currentColor"
        d="M464 720a48 48 0 1 0 96 0a48 48 0 1 0-96 0m16-304v184c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V416c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8m475.7 440l-416-720c-6.2-10.7-16.9-16-27.7-16s-21.6 5.3-27.7 16l-416 720C56 877.4 71.4 904 96 904h832c24.6 0 40-26.6 27.7-48m-783.5-27.9L512 239.9l339.8 588.2z"
      />
    </svg>
  );
};
