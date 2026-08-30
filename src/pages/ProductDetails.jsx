<button
  type="button"
  onClick={() => toggleWishlist(product)}
  aria-label={
    isInWishlist(product.id)
      ? "Remove from wishlist"
      : "Add to wishlist"
  }
  className={`flex h-12 w-12 items-center justify-center border transition ${
    isInWishlist(product.id)
      ? "border-[#b89563] bg-[#2b211c] text-white"
      : "border-[#d3c5b3] text-[#4d4037] hover:border-[#b89563]"
  }`}
>
  <Heart
    size={18}
    strokeWidth={1.3}
    fill={
      isInWishlist(product.id)
        ? "currentColor"
        : "none"
    }
  />
</button>