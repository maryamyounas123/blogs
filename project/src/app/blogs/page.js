import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
function Page() {
  return (
    <div>
    <div className="bg-amber-400 min-h-screen p-4">
    <div>
   <Dialog>
  <DialogTrigger>
    <button className="w-40 h-9 ml-4 mt-2 border-amber-950 border-2 rounded flex justify-center items-center hover:bg-blue-300 hover:border-black px-4 py-2">
      Add Blog
    </button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>

    
    
    </div>
    <div className="p-6 flex flex-row gap-2">
      <Card className="w-[300px] border-amber-950 border-2 ">
        <CardHeader>
          <CardTitle>blog1</CardTitle>
          <CardDescription><h4>jwdhgcvedtcedy</h4>
          <h4>hqegvcgevdcghev</h4>
          <h4>jhedfbvcedgfcge</h4></CardDescription>
          <div className="flex gap-2">
            <Dialog>
  <DialogTrigger>
    <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center hover:bg-blue-300 hover:border black">edit</button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog 1</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>
        
         <AlertDialog>
  <AlertDialogTrigger> <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center  hover:bg-blue-300 hover:border black">delete</button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
         </div>
        </CardHeader>

      </Card>
      <Card className="w-[300px] border-amber-950 border-2">
        <CardHeader>
          <CardTitle>blog2</CardTitle>
         <CardDescription><h4>jwdhgcvedtcedy</h4>
          <h4>hqegvcgevdcghev</h4>
          <h4>jhedfbvcedgfcge</h4></CardDescription>
          <div className="flex gap-2">
            <Dialog>
  <DialogTrigger>
    <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center hover:bg-blue-300 hover:border black">edit</button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog 2</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>
         
         <AlertDialog>
  <AlertDialogTrigger><button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center  hover:bg-blue-300 hover:border black">delete</button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
         </div>
        </CardHeader>

      </Card>
      <Card className="w-[300px] border-amber-950 border-2">
        <CardHeader>
          <CardTitle>blog3</CardTitle>
          <CardDescription><h4>jwdhgcvedtcedy</h4>
          <h4>hqegvcgevdcghev</h4>
          <h4>jhedfbvcedgfcge</h4></CardDescription>
          <div className="flex gap-2">
           <Dialog>
  <DialogTrigger>
    <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center hover:bg-blue-300 hover:border black">edit</button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog 3</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>
         <AlertDialog>
  <AlertDialogTrigger><button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center  hover:bg-blue-300 hover:border black">delete</button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
         </div>
        </CardHeader>

      </Card>
      <Card className="w-[300px] border-amber-950 border-2">
        <CardHeader>
          <CardTitle>blog4</CardTitle>
          <CardDescription><h4>jwdhgcvedtcedy</h4>
          <h4>hqegvcgevdcghev</h4>
          <h4>jhedfbvcedgfcge</h4></CardDescription>
          <div className="flex gap-2">
            <Dialog>
  <DialogTrigger>
   <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center hover:bg-blue-300 hover:border black">edit</button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog 4</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>
         <AlertDialog>
  <AlertDialogTrigger><button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center  hover:bg-blue-300 hover:border black">delete</button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
         
         </div>
        </CardHeader>

      </Card>
    </div>
    <div className="flex p-6 pt-1">
     <Card className="w-[300px] border-amber-950 border-2">
        <CardHeader>
          <CardTitle>blog4</CardTitle>
          <CardDescription><h4>jwdhgcvedtcedy</h4>
          <h4>hqegvcgevdcghev</h4>
          <h4>jhedfbvcedgfcge</h4></CardDescription>
          <div className="flex ">
            <Dialog>
  <DialogTrigger>
    <button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center hover:bg-blue-300 hover:border black">edit</button>
  </DialogTrigger>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Blog 5</DialogTitle>
      <DialogDescription>
        Update the blog details below.
      </DialogDescription>
    </DialogHeader>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Title</label>
      <input
        type="text"
        placeholder="Enter blog title"
        className="border p-2 rounded-md"
      />
    </div>
    <div className="flex flex-col gap-2 mt-4">
      <label className="text-sm font-semibold">Edit Description</label>
      <textarea
        placeholder="Enter blog description"
        className="border p-2 rounded-md h-24 resize-none"
      ></textarea>
    </div>
  </DialogContent>
</Dialog>
         <AlertDialog>
  <AlertDialogTrigger><button className="w-25 border-amber-950 border-2 rounded-2xl flex justify-center items-center  hover:bg-blue-300 hover:border black">delete</button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account
        and remove your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
         </div>
        </CardHeader>

      </Card>
      </div>
    </div>
    </div>
  );
}

export default Page;
