"use client";

import { BellDot, CircleQuestionMark } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
    return (
        <div className="h-16 bg-white border-b px-6 flex items-center justify-between sticky top-0 z-99">

            <Image
                src="/images/logo.svg"
                alt="HCMatrix"
                width={120}
                height={120}
            />
            <div className="flex items-center gap-6">

                <CircleQuestionMark />

                <BellDot />

                <Image
                    src="/images/Group.svg"
                    alt="HCMatrix"
                    width={20}
                    height={20}
                />



            </div>

        </div>
    );
}