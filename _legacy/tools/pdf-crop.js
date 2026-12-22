// JXA: render a cropped region of one PDF page at high resolution.
// Usage: osascript -l JavaScript pdf-crop.js <pdf> <pageNumber> <x0> <y0> <x1> <y1> <outPng> <outWidthPx>
// x/y are fractions (0..1) of the page, measured from the top-left corner.
ObjC.import('Foundation');
ObjC.import('AppKit');
ObjC.import('PDFKit');

function run(argv) {
  const [pdfPath, pageNo, fx0, fy0, fx1, fy1, out, outW] = argv;
  const doc = $.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(pdfPath));
  if (doc.isNil()) return 'could not open pdf';
  const page = doc.pageAtIndex(parseInt(pageNo, 10) - 1);
  const b = page.boundsForBox($.kPDFDisplayBoxMediaBox);
  const W = b.size.width, H = b.size.height;
  const x0 = b.origin.x + parseFloat(fx0) * W, x1 = b.origin.x + parseFloat(fx1) * W;
  const yTop = b.origin.y + H - parseFloat(fy0) * H, yBot = b.origin.y + H - parseFloat(fy1) * H;
  const rect = $.NSMakeRect(x0, yBot, x1 - x0, yTop - yBot);
  page.setBoundsForBox(rect, $.kPDFDisplayBoxMediaBox);
  page.setBoundsForBox(rect, $.kPDFDisplayBoxCropBox);
  const w = parseFloat(outW), h = w * (rect.size.height / rect.size.width);
  const img = page.thumbnailOfSizeForBox($.NSMakeSize(w, h), $.kPDFDisplayBoxCropBox);
  const rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
  const png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary);
  png.writeToFileAtomically(out, true);
  return 'page ' + pageNo + ' size ' + W + 'x' + H + ' -> ' + Math.round(w) + 'x' + Math.round(h);
}
