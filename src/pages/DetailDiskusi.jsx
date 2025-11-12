import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageSquare, User, Calendar, Send, ThumbsUp, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function DetailDiskusi() {
  const [diskusiId, setDiskusiId] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [newComment, setNewComment] = useState("");
  const queryClient = useQueryClient();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    setDiskusiId(id);

    // Get current user
    base44.auth.me().then(user => {
      setCurrentUser(user);
    }).catch(() => {
      setCurrentUser(null);
    });
  }, []);

  const { data: diskusi, isLoading: isLoadingDiskusi } = useQuery({
    queryKey: ['diskusi', diskusiId],
    queryFn: async () => {
      const list = await base44.entities.Diskusi.list();
      return list.find(d => d.id === diskusiId);
    },
    enabled: !!diskusiId,
  });

  const { data: comments, isLoading: isLoadingComments } = useQuery({
    queryKey: ['comments', diskusiId],
    queryFn: () => base44.entities.KomentarDiskusi.filter({ id_diskusi: diskusi.id_diskusi }, '-created_date'),
    enabled: !!diskusi?.id_diskusi,
    initialData: [],
  });

  const { data: allLikes } = useQuery({
    queryKey: ['likes'],
    queryFn: () => base44.entities.LikeKomentar.list(),
    initialData: [],
  });

  const createCommentMutation = useMutation({
    mutationFn: (data) => base44.entities.KomentarDiskusi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', diskusiId] });
      setNewComment("");
    },
  });

  const toggleLikeMutation = useMutation({
    mutationFn: async ({ komentarId, isLiked }) => {
      if (isLiked) {
        // Unlike: hapus like
        const like = allLikes.find(
          l => l.id_komentar === komentarId && l.email_user === currentUser.email
        );
        if (like) {
          await base44.entities.LikeKomentar.delete(like.id);
        }
      } else {
        // Like: tambah like baru
        await base44.entities.LikeKomentar.create({
          id_komentar: komentarId,
          email_user: currentUser.email,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['likes'] });
    },
  });

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !currentUser) return;

    createCommentMutation.mutate({
      id_diskusi: diskusi.id_diskusi,
      isi_komentar: newComment.trim(),
      nama_user: currentUser.full_name || currentUser.email,
    });
  };

  const handleToggleLike = (komentarId) => {
    if (!currentUser) return;

    const isLiked = allLikes.some(
      l => l.id_komentar === komentarId && l.email_user === currentUser.email
    );

    toggleLikeMutation.mutate({ komentarId, isLiked });
  };

  const getLikeCount = (komentarId) => {
    return allLikes.filter(l => l.id_komentar === komentarId).length;
  };

  const isLikedByUser = (komentarId) => {
    if (!currentUser) return false;
    return allLikes.some(
      l => l.id_komentar === komentarId && l.email_user === currentUser.email
    );
  };

  if (isLoadingDiskusi) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="p-8">
          <Skeleton className="h-8 w-3/4 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </Card>
      </div>
    );
  }

  if (!diskusi) {
    return (
      <div className="max-w-4xl mx-auto">
        <Alert variant="destructive">
          <AlertDescription>Diskusi tidak ditemukan</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to={createPageUrl('ForumDiskusi')}
        className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-semibold mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Kembali ke Forum
      </Link>

      {/* Discussion Detail */}
      <Card className="border-2 border-sky-200 shadow-xl mb-6">
        <div className="bg-gradient-to-r from-indigo-400 to-blue-400 p-6 border-b-2 border-indigo-300">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">{diskusi.judul}</h1>
          <div className="flex flex-wrap items-center gap-4 text-white/90">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">{diskusi.nama_guru}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(diskusi.created_date), 'dd MMMM yyyy, HH:mm')}</span>
            </div>
          </div>
        </div>
        <CardContent className="p-6">
          <p className="text-gray-700 leading-relaxed text-lg">{diskusi.deskripsi}</p>
        </CardContent>
      </Card>

      {/* Comment Section */}
      <Card className="border-2 border-sky-200 shadow-xl">
        <div className="bg-gradient-to-r from-sky-100 to-blue-100 p-4 border-b-2 border-sky-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Komentar ({comments.length})
          </h2>
        </div>
        <CardContent className="p-6">
          {/* Comment Form */}
          {currentUser ? (
            <form onSubmit={handleSubmitComment} className="mb-6">
              <div className="bg-sky-50 rounded-xl p-4 border-2 border-sky-200">
                <Textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Tulis komentar Anda..."
                  className="mb-3 bg-white border-2 border-sky-200 focus:border-sky-500 min-h-[100px]"
                  disabled={createCommentMutation.isPending}
                />
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={!newComment.trim() || createCommentMutation.isPending}
                    className="bg-gradient-to-r from-indigo-400 to-blue-400 hover:from-indigo-500 hover:to-blue-500"
                  >
                    {createCommentMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Mengirim...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Kirim Komentar
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          ) : (
            <Alert className="mb-6 bg-amber-50 border-amber-300">
              <AlertDescription>
                Anda harus login untuk memberikan komentar
              </AlertDescription>
            </Alert>
          )}

          {/* Comments List */}
          {isLoadingComments ? (
            <div className="space-y-4">
              {Array(3).fill(0).map((_, i) => (
                <div key={i} className="border-2 border-gray-200 rounded-lg p-4">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ))}
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <MessageSquare className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-600 font-semibold">Belum ada komentar</p>
              <p className="text-gray-500 text-sm">Jadilah yang pertama berkomentar</p>
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => {
                const likeCount = getLikeCount(comment.id);
                const isLiked = isLikedByUser(comment.id);

                return (
                  <div
                    key={comment.id}
                    className="border-2 border-sky-200 rounded-xl p-4 bg-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-400 flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{comment.nama_user}</p>
                          <p className="text-xs text-gray-500">
                            {format(new Date(comment.created_date), 'dd MMM yyyy, HH:mm')}
                          </p>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3 ml-13">
                      {comment.isi_komentar}
                    </p>
                    <div className="ml-13">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleLike(comment.id)}
                        disabled={!currentUser || toggleLikeMutation.isPending}
                        className={`${
                          isLiked
                            ? 'text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100'
                            : 'text-gray-600 hover:text-gray-700'
                        }`}
                      >
                        <ThumbsUp className={`w-4 h-4 mr-2 ${isLiked ? 'fill-current' : ''}`} />
                        {likeCount > 0 && <span className="font-semibold">{likeCount}</span>}
                        {likeCount === 0 && 'Like'}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}