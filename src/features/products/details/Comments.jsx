"use client";

import { useRef, useState } from "react";
import { ThumbsUp, ThumbsDown, ChevronDown, Star } from "lucide-react";

export default function Comments() {
  const [commentText, setCommentText] = useState("");
  const textareaRef = useRef(null);
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "Gabriel",
      image: "/image/comment/person2.jpg",
      date: "July 28, 2023",
      rating: 4.8,
      text: "I needed a fast, efficient laptop for on the go use. Battery life is amazing. Build quality is fantastic. Perfect fit for my needs.",
      likes: 12,
      dislikes: 2,
      liked: false,
      disliked: false,
    },
    {
      id: 2,
      name: "Jimmy Smith",
      image: "/image/comment/person1.png",
      date: "May 28, 2023",
      rating: 5.0,
      text: "This macbook air at first feels just so big to me using it for school, and after a while, it felt as a perfect size. I look at it sometimes and realize how portable and small it is, but IT FEELS AS BIG AS LIKE A TV SCREEN. It's not a huge computer, but when your doing work and typing or whatever watching youtube it feels like a movie screen, beautiful. I never had such a good computer that just feels like a breath of fresh air. If you are contemplating on buying one, I would get 512 GB of storage and 16 ram. You will not be disappointed if you buy this no matter what, I strongly recommend it.",
      likes: 8,
      dislikes: 0,
      liked: false,
      disliked: false,
    },
    {
      id: 3,
      name: "sarah Anderson",
      image: "/image/comment/person3.png",
      date: "April 20, 2023",
      rating: 4.2,
      text: "This was my first personal Mac purchase. We are using a combination of Mac & PC at work and while my PC skills are good the Mac side needs work. So far I like the experience, although not all my apps will run on the Mac, I am finding workarounds. One person found this helpful.",
      likes: 34,
      dislikes: 5,
      liked: false,
      disliked: false,
    },
  ]);

  const [expandedComments, setExpandedComments] = useState([]);

  const handleAddComment = () => {
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      name: "You",
      image: null,
      date: new Date().toLocaleDateString(),
      rating: null,
      text: commentText,
      likes: 0,
      dislikes: 0,
      liked: false,
      disliked: false,
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentText("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "55px";
    }
  };

  const handleTextChange = (e) => {
    setCommentText(e.target.value);

    e.target.style.height = "55px";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  const handleShowMore = (id) => {
    setExpandedComments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleVote = (id, type) => {
    setComments((prev) =>
      prev.map((comment) => {
        if (comment.id !== id) return comment;

        const isLiked = comment.liked;
        const isDisliked = comment.disliked;

        if (type === "like") {
          return {
            ...comment,
            liked: !isLiked,
            disliked: false,
            likes: comment.likes + (isLiked ? -1 : 1),
            dislikes: comment.dislikes - (isDisliked ? 1 : 0),
          };
        }

        return {
          ...comment,
          disliked: !isDisliked,
          liked: false,
          dislikes: comment.dislikes + (isDisliked ? -1 : 1),
          likes: comment.likes - (isLiked ? 1 : 0),
        };
      }),
    );
  };

  return (
    <section id="comments" className="mt-10 scroll-mt-24">
      <h2 className="mb-4 text-[19px] font-semibold">Comments</h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <div>
          <p className="mb-4 text-[16px] font-medium text-black">
            leave your comments here for other customers
          </p>

          <textarea
            ref={textareaRef}
            value={commentText}
            onChange={handleTextChange}
            placeholder="Share your thoughts about this product here"
            className="h-[55px] max-h-[120px] w-full resize-none overflow-y-auto rounded-[8px] border border-gray-400 p-3 text-[13px] outline-none [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
          />

          <button
            type="button"
            onClick={handleAddComment}
            className="mt-2 w-full cursor-pointer rounded-[8px] border border-hover py-3 text-[13px] text-hover"
          >
            COMMENT
          </button>

          <div className="mt-6">
            <h3 className="mb-3 text-[17px] font-semibold text-black">
              By feature
            </h3>

            {[
              { name: "Battery charge", rating: "4.8" },
              { name: "Monitor", rating: "4.9" },
              { name: "Lightness", rating: "4.3" },
            ].map((item) => (
              <div
                key={item.name}
                className="mb-4 flex items-center justify-between gap-2 text-[13px]"
              >
                <span className="whitespace-nowrap">{item.name}</span>

                <div className="h-[4px] w-[130px] rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-orange-500"
                    style={{
                      width: `${(Number(item.rating) / 5) * 100}%`,
                    }}
                  />
                </div>

                <span className="text-[15px] font-semibold text-black">
                  {item.rating}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {comments.map((comment) => {
            const isExpanded = expandedComments.includes(comment.id);

            return (
              <div key={comment.id} className="rounded-[8px] bg-comment p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
                      {comment.image && (
                        <img
                          src={comment.image}
                          alt={comment.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div>
                      <h4 className="text-[16px] font-semibold text-black">
                        {comment.name}
                      </h4>

                      <p className="text-[11px] text-blog">{comment.date}</p>
                    </div>
                  </div>

                  {comment.rating !== null && (
                    <div className="flex h-[30px] w-[51px] items-center justify-center gap-1 rounded-[8px] bg-box-shop text-[14px] text-white">
                      <Star fill="white" size={15} />
                      {comment.rating}
                    </div>
                  )}
                </div>

                <p
                  className={`my-4 text-[13px] leading-6 text-black ${
                    isExpanded ? "" : "line-clamp-3"
                  }`}
                >
                  {comment.text}
                </p>

                {comment.text.split(" ").length > 20 && (
                  <button
                    type="button"
                    onClick={() => handleShowMore(comment.id)}
                    className="mb-4 flex w-full cursor-pointer items-center justify-end gap-3 text-[14px] text-hover"
                  >
                    <span>{isExpanded ? "Show Less" : "Show More"}</span>
                    <ChevronDown size={20} />
                  </button>
                )}

                <div className="mb-4 flex justify-end gap-4 text-blog">
                  <button
                    type="button"
                    onClick={() => handleVote(comment.id, "like")}
                    className="flex cursor-pointer items-center gap-1 text-[14px]"
                  >
                    <ThumbsUp
                      size={20}
                      className={
                        comment.liked ? "fill-hover text-hover" : "text-hover"
                      }
                    />
                    {comment.likes}
                  </button>

                  <span>|</span>

                  <button
                    type="button"
                    onClick={() => handleVote(comment.id, "dislike")}
                    className="flex cursor-pointer items-center gap-1 text-[14px]"
                  >
                    <ThumbsDown
                      size={20}
                      className={
                        comment.disliked
                          ? "fill-hover text-hover"
                          : "text-hover"
                      }
                    />
                    {comment.dislikes}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
