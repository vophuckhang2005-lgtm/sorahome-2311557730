// products.js — SoraHome data store (2 sản phẩm vệ sinh khe rãnh & đa năng giá gốc)
const PRODUCTS = [
  {
    id: 1,
    name: "Bàn Chải Mini Đa Năng Chà Khe Hẹp",
    shortName: "Bàn Chải Mini Đa Năng",
    category: "crevice",
    categoryName: "Bàn Chải Khe Hẹp & Đa Năng",
    price: 8000,
    originalPrice: 15000,
    rating: 4.9,
    reviewsCount: 94,
    tag: "Giá gốc tốt nhất",
    description: "Thiết kế nhỏ gọn với tay cầm công thái học uốn cong có lỗ treo và sợi cước nylon dày chống mài mòn. Chuyên dùng chà rãnh cửa sổ, chân vòi lavabo, khe bàn phím, góc bếp và nội thất ô tô.",
    longDesc: "Bàn Chải Mini Đa Năng SoraHome là trợ thủ đắc lực giúp làm sạch các khe hẹp và vết bẩn cứng đầu mà bàn chải lớn không chạm tới được. Đầu cọ thon gọn với mật độ sợi lông cước nylon cứng cáp giúp đánh bay bụi bẩn trong rãnh trượt cửa sổ, cặn bám quanh chân vòi lavabo, khe ron gạch, khe bàn phím và góc bếp mà không gây trầy xước bề mặt. Tay cầm nhựa PP nguyên sinh phối 2 tông màu Bắc Âu trang nhã, uốn cong chống trượt khi ướt và có sẵn lỗ treo tiện lợi.",
    spec: "Thiết kế cầm tay nhỏ gọn • Tay cầm 2 tông màu có lỗ treo • Sợi cước nylon dày bền bỉ",
    material: "Nhựa PP nguyên sinh chống mài mòn & Sợi cước nylon đàn hồi",
    cardBg: "#F0FDF4",
    cardAccent: "#0F5C6E",
    image: "images/products/ban-chai-mini-1.jpg",
    gallery: [
      "images/products/ban-chai-mini-1.jpg",
      "images/products/ban-chai-mini-2.jpg",
      "images/products/ban-chai-mini-3.jpg",
      "images/products/ban-chai-mini-4.jpg"
    ]
  },
  {
    id: 2,
    name: "Bàn Chải Vệ Sinh Khe Rãnh 23cm",
    shortName: "Bàn Chải Khe Rãnh 23cm",
    category: "crevice",
    categoryName: "Bàn Chải Khe Hẹp & Đa Năng",
    price: 2000,
    originalPrice: 5000,
    rating: 5.0,
    reviewsCount: 128,
    tag: "Lẻ 1 / Combo 3 / Combo 5",
    description: "Thân dài 23cm thon gọn, đầu chổi uốn cong nhẹ dễ len sâu vào rãnh cửa lùa, khe bồn rửa, bếp ga và ron gạch. Sợi cước nylon đen mật độ cao cắt phẳng đều đánh bay cặn bẩn nhanh chóng.",
    longDesc: "Bàn Chải Vệ Sinh Khe Rãnh 23cm SoraHome chuyên trị các khe rãnh hẹp và sâu như đường ray cửa lùa, khe tủ lạnh, mép bồn rửa lavabo, bếp ga và đường ron gạch nhà tắm. Thiết kế sống lưng gia cố chắc chắn giúp tì lực hiệu quả, đầu chổi uốn cong nhẹ tiếp cận góc khuất dễ dàng và tay cầm có sẵn lỗ treo tiện lợi. Có sẵn 3 tùy chọn mua Lẻ 1 cái (2.000đ), Combo 3 cái (6.000đ) hoặc Combo 5 cái (10.000đ) trên Shopee.",
    spec: "Chiều dài: 23cm • Tùy chọn: Lẻ 1 cái / Combo 3 cái / Combo 5 cái • Tay cầm có lỗ treo",
    material: "Nhựa PP cứng cáp & Sợi cước nylon đen mật độ cao",
    cardBg: "#F8FAFC",
    cardAccent: "#0284C7",
    image: "images/products/ban-chai-khe-ranh-1.jpg",
    gallery: [
      "images/products/ban-chai-khe-ranh-1.jpg",
      "images/products/ban-chai-khe-ranh-2.jpg",
      "images/products/ban-chai-khe-ranh-3.jpg",
      "images/products/ban-chai-khe-ranh-4.jpg"
    ]
  },
  {
    id: 3,
    name: "Cọ Rửa Bồn Inox Đa Năng (Có Bọc)",
    shortName: "Cọ Rửa Bồn Inox",
    category: "kitchen",
    categoryName: "Cọ Rửa Bếp & Bồn Inox",
    price: 9000,
    originalPrice: 15000,
    rating: 5.0,
    reviewsCount: 48,
    tag: "Bán chạy nhà bếp",
    description: "Sợi thép không gỉ đan dày cứng cáp, chuyên đánh bay vết ố bồn rửa chén, mảng bám cháy xém đáy nồi và bếp gas. Tay cầm inox có bọc kín êm tay kèm móc treo chữ D.",
    longDesc: "Cọ Rửa Bồn Inox Đa Năng Có Bọc SoraHome (Mã OTK196) sử dụng bó sợi thép không gỉ đan dày chịu lực cao, giúp xử lý nhanh cặn dầu mỡ, vết cháy đáy nồi chảo và vết ố lâu ngày ở bồn rửa chén inox. Phần tay cầm bằng inox dập bọc kín giúp cầm chắc tay, không cấn xước da tay khi chà mạnh và có sẵn móc treo chữ D gọn gàng.",
    spec: "Trọng lượng: ~80g • Tay cầm inox có bọc êm tay • Móc treo chữ D • Mã OTK196",
    material: "Thép không gỉ (Inox) đan dày bền bỉ, chống gỉ sét",
    cardBg: "#F5F3EE",
    cardAccent: "#0F5C6E",
    image: "images/products/co-rua-bon-inox-1.jpg",
    gallery: [
      "images/products/co-rua-bon-inox-1.jpg",
      "images/products/co-rua-bon-inox-2.jpg",
      "images/products/co-rua-bon-inox-3.jpg",
      "images/products/co-rua-bon-inox-4.jpg"
    ]
  }
];

const CATEGORIES = [
  { id: "all", name: "Tất cả sản phẩm" },
  { id: "crevice", name: "Bàn chải khe hẹp & Đa năng" },
  { id: "kitchen", name: "Cọ rửa bếp & Bồn Inox" }
];
