import Image from "@11ty/eleventy-img";
import path from "path";

export default async function galleryImageThumbHelper(
    src,
    alt
) {
    // Extract filename without extension
    const filename = path.parse(src).name;

    let metadata = await Image(src, {
        widths: [300],
        formats: ["jpeg"],
        outputDir: "./dist/images/gallery/thumbs/",
        urlPath: "/images/gallery/thumbs/",
        filenameFormat: function (id, src, width, format) {
            return `${filename}-${width}.${format}`;
        },
    });

    const imageAttributes = {
        alt,
        loading: "lazy",
        decoding: "async",
    };

    return Image.generateHTML(metadata, imageAttributes);
};