"use client";

import { trpc } from "@/lib/trpc/client";
import { Status } from "@/types/status";
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownSection,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Spinner,
} from "@nextui-org/react";
import { Announcement } from "@prisma/client";
import { User } from "next-auth";
import { useRouter } from "next/navigation";
import { FC, JSX, useState } from "react";
// import dropdown icon from react-icons
import { FaChevronDown } from "react-icons/fa";

type Props = {
  announcement: Announcement;
  user: User;
};

const AnnouncementCard: FC<Props> = (props): JSX.Element => {
  const { announcement, user } = props;

  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const { mutateAsync: deleteAnnouncement, status } =
    trpc.deleteAnnouncement.useMutation();

  return (
    <>
      <Card
        className="w-full max-w-4xl border border-gray-200 p-4"
        shadow="none"
      >
        <CardHeader className="flex flex-col items-start justify-start">
          <div className="flex w-full items-center justify-between">
            <h3 className="text-2xl">{announcement.title}</h3>
            <Dropdown>
              <DropdownTrigger>
                <Button className="bg-transparent" size="sm">
                  <FaChevronDown />
                </Button>
              </DropdownTrigger>
              <DropdownMenu>
                <DropdownSection>
                  <DropdownItem
                    href={`/announcements/edit?id=${announcement.id}`}
                  >
                    Edit
                  </DropdownItem>
                  <DropdownItem onPress={onOpen}>Delete</DropdownItem>
                </DropdownSection>
              </DropdownMenu>
            </Dropdown>
          </div>

          <p className="text-xs text-gray-500">
            {announcement.author} posted on{" "}
            {new Date(announcement.createdAt).toUTCString()}
          </p>
        </CardHeader>

        <CardBody>
          <p>{announcement.content}</p>
        </CardBody>
      </Card>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Delete Announcement
              </ModalHeader>
              <ModalBody>
                <p>
                  Are you sure you want to delete the announcement titled{" "}
                  {announcement.title}?
                </p>
              </ModalBody>
              <ModalFooter>
                <Button
                  color="default"
                  variant="light"
                  onPress={onClose}
                  disabled={status === "loading"}
                  className="disabled:opacity-50"
                >
                  Close
                </Button>
                <Button
                  color="danger"
                  className="disabled:opacity-50"
                  disabled={status === "loading"}
                  onPress={() => {
                    deleteAnnouncement({
                      auth: user.secret,
                      announcement: {
                        id: announcement.id,
                      },
                    })
                      .then(() => {
                        onClose();
                      })
                      .catch(() => {
                        onClose();
                      });
                  }}
                >
                  {status === "loading" ? (
                    <Spinner size="sm" color="white" />
                  ) : (
                    "Delete"
                  )}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default AnnouncementCard;
