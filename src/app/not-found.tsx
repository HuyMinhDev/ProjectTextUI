"use client";
import Error from "next/error";

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        {/* 
        - The 'UI not found' case will be handled in the 'not-found' file inside the [locale] folder.
        - This file exists to redirect to it due to the behavior of the nextIntl library. 
        - THE PURPOSE IS TO MAKE THAT 404 NOT FOUND PAGE MULTIL-LANGUAGE AS WELL.
        */}
        <Error statusCode={404} />
      </body>
    </html>
  );
}
