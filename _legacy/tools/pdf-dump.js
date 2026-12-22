// JXA (osascript -l JavaScript): dump text + page previews of a PDF using macOS PDFKit.
// Usage: osascript -l JavaScript _legacy/tools/pdf-dump.js <pdf> <outDir> [maxSidePx]
ObjC.import('Foundation');
ObjC.import('AppKit');
ObjC.import('PDFKit');

function run(argv) {
  const pdfPath = argv[0];
  const outDir = argv[1];
  const maxSide = parseInt(argv[2] || '1500', 10);
  const url = $.NSURL.fileURLWithPath(pdfPath);
  const doc = $.PDFDocument.alloc.initWithURL(url);
  if (doc.isNil()) return 'could not open pdf';
  const n = doc.pageCount;
  let text = '';
  for (let i = 0; i < n; i++) {
    const page = doc.pageAtIndex(i);
    const s = page.string;
    text += '\n\n===== PAGE ' + (i + 1) + ' =====\n' + (s.isNil() ? '' : ObjC.unwrap(s));
    const bounds = page.boundsForBox($.kPDFDisplayBoxMediaBox);
    const w = bounds.size.width, h = bounds.size.height;
    const scale = maxSide / Math.max(w, h);
    const img = page.thumbnailOfSizeForBox($.NSMakeSize(w * scale, h * scale), $.kPDFDisplayBoxMediaBox);
    const tiff = img.TIFFRepresentation;
    const rep = $.NSBitmapImageRep.imageRepWithData(tiff);
    const png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary);
    png.writeToFileAtomically(outDir + '/page-' + String(i + 1).padStart(2, '0') + '.png', true);
  }
  $.NSString.alloc.initWithUTF8String(text).writeToFileAtomicallyEncodingError(outDir + '/text.txt', true, $.NSUTF8StringEncoding, null);
  return 'pages=' + n;
}
